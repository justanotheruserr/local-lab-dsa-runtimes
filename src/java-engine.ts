import { fetchVerifiedAsset } from "./assets";
import { ASSETS, CHEERPJ } from "./config";
import { CompilationError, type RunResult, type RuntimeCallbacks } from "./types";

declare global {
  interface Window {
    cheerpjInit(options?: object): Promise<void>;
    cheerpjCreateDisplay(width: number, height: number, parent?: HTMLElement): void;
    cheerpjAddStringFile(path: string, content: Uint8Array): void;
    cheerpjRunMain(mainClass: string, classPath: string, ...args: string[]): Promise<number>;
  }
}

const encoder = new TextEncoder();
let javaReady: Promise<void> | undefined;

function loadScript(url: string): Promise<void> {
  const existing = document.querySelector<HTMLScriptElement>(`script[src="${url}"]`);
  if (existing?.dataset.loaded === "true") return Promise.resolve();

  return new Promise((resolve, reject) => {
    const script = existing ?? document.createElement("script");
    script.src = url;
    script.async = true;
    script.addEventListener("load", () => {
      script.dataset.loaded = "true";
      resolve();
    }, { once: true });
    script.addEventListener("error", () => reject(new Error(`Unable to load ${url}`)), { once: true });
    if (!existing) document.head.append(script);
  });
}

async function initializeJava(): Promise<void> {
  javaReady ??= (async () => {
    await loadScript(CHEERPJ.scriptUrl);
    await window.cheerpjInit({ status: "none" });

    let display = document.getElementById("local-lab-java-display");
    if (!display) {
      display = document.createElement("div");
      display.id = "local-lab-java-display";
      display.hidden = true;
      document.body.append(display);
      window.cheerpjCreateDisplay(1, 1, display);
    }

    const tools = await fetchVerifiedAsset(ASSETS.javaTools.url, ASSETS.javaTools.sha256);
    window.cheerpjAddStringFile("/str/local-lab-tools.jar", new Uint8Array(tools));
  })();
  return javaReady;
}

function getConsole(callbacks: RuntimeCallbacks): {
  element: HTMLElement;
  observer: MutationObserver;
  stdout: () => string;
} {
  let element = document.getElementById("console");
  if (!element) {
    element = document.createElement("pre");
    element.id = "console";
    element.hidden = true;
    document.body.append(element);
  }
  element.textContent = "";
  let output = "";
  const observer = new MutationObserver(() => {
    const next = element?.textContent ?? "";
    const delta = next.slice(output.length);
    output = next;
    if (delta) callbacks.stdout?.(delta);
  });
  observer.observe(element, { childList: true, characterData: true, subtree: true });
  return { element, observer, stdout: () => output || element?.textContent || "" };
}

function deriveMainClass(source: string): { className: string; fileName: string } {
  const publicClass = source.match(/public\s+(?:final\s+)?class\s+([A-Za-z_$][\w$]*)/);
  const anyClass = source.match(/class\s+([A-Za-z_$][\w$]*)/);
  const className = publicClass?.[1] ?? anyClass?.[1] ?? "Main";
  const packageName = source.match(/package\s+([\w.]+)\s*;/)?.[1];
  return {
    className: packageName ? `${packageName}.${className}` : className,
    fileName: `${className}.java`
  };
}

const runnerSource = `
import java.io.ByteArrayInputStream;
import java.lang.reflect.InvocationTargetException;
import java.nio.charset.StandardCharsets;

public final class LocalLabRunner {
  public static void main(String[] args) throws Throwable {
    System.setIn(new ByteArrayInputStream(args[1].getBytes(StandardCharsets.UTF_8)));
    try {
      Class.forName(args[0]).getMethod("main", String[].class).invoke(null, (Object) new String[0]);
    } catch (InvocationTargetException error) {
      throw error.getCause();
    }
  }
}
`;

export async function runJava(
  source: string,
  stdin = "",
  callbacks: RuntimeCallbacks = {}
): Promise<RunResult> {
  await initializeJava();
  const output = getConsole(callbacks);
  const { className, fileName } = deriveMainClass(source);
  const classPath = "/str/local-lab-tools.jar:/files/";

  window.cheerpjAddStringFile(`/str/${fileName}`, encoder.encode(source));
  window.cheerpjAddStringFile("/str/LocalLabRunner.java", encoder.encode(runnerSource));

  try {
    const compileCode = await window.cheerpjRunMain(
      "com.sun.tools.javac.Main",
      classPath,
      `/str/${fileName}`,
      "/str/LocalLabRunner.java",
      "-d", "/files/",
      "-Xlint"
    );
    if (compileCode !== 0) {
      throw new CompilationError("Java compilation failed.", output.stdout());
    }

    const exitCode = await window.cheerpjRunMain("LocalLabRunner", classPath, className, stdin);
    return { exitCode, stdout: output.stdout(), stderr: "" };
  } finally {
    output.observer.disconnect();
  }
}
