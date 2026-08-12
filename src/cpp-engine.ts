import { WASIWorkerHost, type WASIFS } from "@runno/wasi";
import { ASSETS } from "./config";
import { bytesToBlobUrl, extractTarGz, fetchVerifiedAsset, fetchVerifiedGzipAsset } from "./assets";
import { CompilationError, type RunResult, type RuntimeCallbacks } from "./types";

const timestamp = () => {
  const now = new Date();
  return { access: now, modification: now, change: now };
};

let cppBaseFileSystemPromise: Promise<WASIFS> | undefined;
let cppToolchainPromise: Promise<{ clang: ArrayBuffer; linker: ArrayBuffer }> | undefined;

async function getCppBaseFileSystem(): Promise<WASIFS> {
  cppBaseFileSystemPromise ??= fetchVerifiedAsset(
    ASSETS.cppFileSystem.url,
    ASSETS.cppFileSystem.sha256
  ).then(extractTarGz);
  return cppBaseFileSystemPromise;
}

async function getCppToolchain(): Promise<{ clang: ArrayBuffer; linker: ArrayBuffer }> {
  cppToolchainPromise ??= Promise.all([
    fetchVerifiedGzipAsset(
      ASSETS.clang.url,
      ASSETS.clang.sha256,
      ASSETS.clang.uncompressedSha256
    ),
    fetchVerifiedGzipAsset(
      ASSETS.linker.url,
      ASSETS.linker.sha256,
      ASSETS.linker.uncompressedSha256
    )
  ]).then(([clang, linker]) => ({ clang, linker }));
  return cppToolchainPromise;
}

async function runTool(
  binaryUrl: string,
  binaryName: string,
  args: string[],
  fs: WASIFS
): Promise<{ fs: WASIFS; exitCode: number; stdout: string; stderr: string }> {
  let stdout = "";
  let stderr = "";
  const host = new WASIWorkerHost(binaryUrl, {
    args: [binaryName, ...args],
    fs,
    stdout: (text) => { stdout += text; },
    stderr: (text) => { stderr += text; }
  });
  const result = await host.start();
  return { fs: result.fs, exitCode: result.exitCode, stdout, stderr };
}

export class CppSession {
  private readonly host: WASIWorkerHost;
  private readonly programUrl: string;
  private started = false;
  private stdout = "";
  private stderr = "";

  constructor(program: Uint8Array, callbacks: RuntimeCallbacks = {}) {
    this.programUrl = URL.createObjectURL(
      new Blob([new Uint8Array(program)], { type: "application/wasm" })
    );
    this.host = new WASIWorkerHost(this.programUrl, {
      args: ["program"],
      fs: {},
      isTTY: true,
      stdout: (text) => {
        this.stdout += text;
        callbacks.stdout?.(text);
      },
      stderr: (text) => {
        this.stderr += text;
        callbacks.stderr?.(text);
      }
    });
  }

  async start(): Promise<RunResult> {
    if (this.started) throw new Error("This C++ session has already started.");
    this.started = true;
    try {
      const result = await this.host.start();
      return { exitCode: result.exitCode, stdout: this.stdout, stderr: this.stderr };
    } finally {
      URL.revokeObjectURL(this.programUrl);
    }
  }

  async writeInput(text: string): Promise<void> {
    if (!this.started) throw new Error("Start the C++ session before writing input.");
    await this.host.pushStdin(text);
  }

  async writeLine(text: string): Promise<void> {
    await this.writeInput(`${text}\n`);
  }

  async closeInput(): Promise<void> {
    if (!this.started) throw new Error("Start the C++ session before closing input.");
    await this.host.pushEOF();
  }

  stop(): void {
    this.host.kill();
  }
}

export async function compileCpp(
  source: string,
  callbacks: RuntimeCallbacks = {}
): Promise<CppSession> {
  if (typeof SharedArrayBuffer === "undefined" || !globalThis.crossOriginIsolated) {
    throw new Error(
      "C++ requires a cross-origin isolated page. Serve it with COOP: same-origin and COEP: require-corp headers."
    );
  }

  const [baseFs, toolchain] = await Promise.all([
    getCppBaseFileSystem(),
    getCppToolchain()
  ]);

  const fs: WASIFS = {
    ...baseFs,
    "/program.cpp": {
      path: "/program.cpp",
      mode: "string",
      content: source,
      timestamps: timestamp()
    }
  };

  const clangUrl = bytesToBlobUrl(toolchain.clang, "application/wasm");
  const linkerUrl = bytesToBlobUrl(toolchain.linker, "application/wasm");

  try {
    const compile = await runTool(clangUrl, "clang", [
      "-cc1",
      "-emit-obj",
      "-disable-free",
      "-std=c++17",
      "-isysroot", "/sys",
      "-internal-isystem", "/sys/include/c++/v1",
      "-internal-isystem", "/sys/include",
      "-internal-isystem", "/sys/lib/clang/8.0.1/include",
      "-ferror-limit", "20",
      "-fmessage-length", "120",
      "-O2",
      "-o", "/program.o",
      "-x", "c++",
      "/program.cpp"
    ], fs);

    callbacks.stdout?.(compile.stdout);
    callbacks.stderr?.(compile.stderr);
    if (compile.exitCode !== 0) {
      throw new CompilationError("C++ compilation failed.", compile.stderr || compile.stdout);
    }

    const linked = await runTool(linkerUrl, "wasm-ld", [
      "--no-threads",
      "--export-dynamic",
      "-z", "stack-size=8388608",
      "-L/sys/lib/wasm32-wasi",
      "/sys/lib/wasm32-wasi/crt1.o",
      "/program.o",
      "-lc",
      "-lc++",
      "-lc++abi",
      "-o", "/program.wasm"
    ], compile.fs);

    callbacks.stdout?.(linked.stdout);
    callbacks.stderr?.(linked.stderr);
    if (linked.exitCode !== 0) {
      throw new CompilationError("C++ linking failed.", linked.stderr || linked.stdout);
    }

    const program = linked.fs["/program.wasm"];
    if (!program || program.mode !== "binary") {
      throw new Error("The C++ linker did not produce a WebAssembly program.");
    }

    return new CppSession(program.content, callbacks);
  } finally {
    URL.revokeObjectURL(clangUrl);
    URL.revokeObjectURL(linkerUrl);
  }
}

export async function runCpp(
  source: string,
  stdin = "",
  callbacks: RuntimeCallbacks = {}
): Promise<RunResult> {
  const session = await compileCpp(source, callbacks);
  const result = session.start();
  if (stdin) await session.writeInput(stdin);
  await session.closeInput();
  return result;
}
