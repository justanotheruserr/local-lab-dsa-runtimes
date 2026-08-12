import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";

const owner = "justanotheruserr";
const repository = "local-lab-dsa-runtimes";
const version = "0.2.0";
const ref = `v${version}`;
const rawBase = `https://raw.githubusercontent.com/${owner}/${repository}/${ref}`;
const jsdelivrBase = `https://cdn.jsdelivr.net/gh/${owner}/${repository}@${ref}`;

const assets = ["clang.wasm", "clang.wasm.gz", "wasm-ld.wasm", "wasm-ld.wasm.gz", "clang-fs.tar.gz", "tools.jar"];
const integrity = {};
for (const asset of assets) {
  const bytes = await readFile(resolve("assets", asset));
  integrity[asset] = createHash("sha256").update(bytes).digest("hex");
}

const bundle = await readFile(resolve("dist", "local-lab-dsa-runtimes.js"));
const manifest = {
  schemaVersion: 2,
  name: repository,
  version,
  cacheName: `local-lab-dsa-runtimes-v${version}`,
  bundle: {
    url: `${jsdelivrBase}/dist/local-lab-dsa-runtimes.js`,
    sha256: createHash("sha256").update(bundle).digest("hex")
  },
  engines: {
    cpp: {
      implementation: "Clang 8 + libc++ + WASI",
      standard: "C++17",
      interactiveStdin: true,
      assets: {
        clang: {
          url: `${jsdelivrBase}/assets/clang.wasm.gz`,
          sha256: integrity["clang.wasm.gz"],
          uncompressedSha256: integrity["clang.wasm"],
          compression: "gzip",
          downloadBytes: (await readFile(resolve("assets", "clang.wasm.gz"))).byteLength
        },
        linker: {
          url: `${jsdelivrBase}/assets/wasm-ld.wasm.gz`,
          sha256: integrity["wasm-ld.wasm.gz"],
          uncompressedSha256: integrity["wasm-ld.wasm"],
          compression: "gzip",
          downloadBytes: (await readFile(resolve("assets", "wasm-ld.wasm.gz"))).byteLength
        },
        fileSystem: { url: `${rawBase}/assets/clang-fs.tar.gz`, sha256: integrity["clang-fs.tar.gz"] }
      }
    },
    java: {
      implementation: "javac + CheerpJ OpenJDK",
      standard: "Java 8 compiler with CheerpJ 4.3 runtime",
      interactiveStdin: "host-replay",
      loaderUrl: "https://cjrtnc.leaningtech.com/4.3/loader.js",
      tools: { url: `${rawBase}/assets/tools.jar`, sha256: integrity["tools.jar"] }
    },
    python: {
      implementation: "Pyodide",
      version: "0.27.7",
      scriptUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js",
      indexUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
    },
    javascript: { implementation: "Dedicated browser Worker", timeoutMs: 5000 },
    html: { implementation: "Sandboxed iframe" }
  }
};

await mkdir("dist", { recursive: true });
await writeFile(resolve("dist", "runtime-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
await copyFile(resolve("README.md"), resolve("dist", basename("README.md")));
