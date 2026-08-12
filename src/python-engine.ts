import { PYODIDE } from "./config";
import type { RunResult, RuntimeCallbacks } from "./types";

interface PyodideRuntime {
  runPythonAsync(source: string): Promise<unknown>;
  setStdin(options: { stdin: () => string | null; isatty: boolean }): void;
  setStdout(options: { batched: (text: string) => void }): void;
  setStderr(options: { batched: (text: string) => void }): void;
}

declare global {
  interface Window {
    loadPyodide?: (options: { indexURL: string }) => Promise<PyodideRuntime>;
  }
}

let pyodidePromise: Promise<PyodideRuntime> | undefined;

async function loadPyodideRuntime(): Promise<PyodideRuntime> {
  pyodidePromise ??= new Promise<PyodideRuntime>((resolve, reject) => {
    const ready = () => window.loadPyodide!({ indexURL: PYODIDE.indexUrl }).then(resolve, reject);
    if (window.loadPyodide) return void ready();
    const script = document.createElement("script");
    script.src = PYODIDE.scriptUrl;
    script.onload = ready;
    script.onerror = () => reject(new Error("Unable to load Pyodide."));
    document.head.append(script);
  });
  return pyodidePromise;
}

export async function runPython(
  source: string,
  stdin = "",
  callbacks: RuntimeCallbacks = {}
): Promise<RunResult> {
  const pyodide = await loadPyodideRuntime();
  let stdout = "";
  let stderr = "";
  let inputRead = false;

  pyodide.setStdout({ batched: (text) => { stdout += `${text}\n`; callbacks.stdout?.(`${text}\n`); } });
  pyodide.setStderr({ batched: (text) => { stderr += `${text}\n`; callbacks.stderr?.(`${text}\n`); } });
  pyodide.setStdin({
    isatty: true,
    stdin: () => {
      if (inputRead) return null;
      inputRead = true;
      return stdin;
    }
  });

  try {
    await pyodide.runPythonAsync(source);
    return { exitCode: 0, stdout, stderr };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    stderr += `${message}\n`;
    callbacks.stderr?.(`${message}\n`);
    return { exitCode: 1, stdout, stderr };
  }
}
