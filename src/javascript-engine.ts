import type { RunResult, RuntimeCallbacks } from "./types";

export async function runJavaScript(
  source: string,
  stdin = "",
  callbacks: RuntimeCallbacks = {},
  timeoutMs = 5000
): Promise<RunResult> {
  const workerSource = `
    const lines = ${JSON.stringify(stdin.split(/\r?\n/))};
    let inputIndex = 0;
    const write = (channel, values) => postMessage({ channel, text: values.map(String).join(" ") + "\\n" });
    console.log = (...values) => write("stdout", values);
    console.info = (...values) => write("stdout", values);
    console.warn = (...values) => write("stderr", values);
    console.error = (...values) => write("stderr", values);
    self.prompt = () => lines[inputIndex++] ?? null;
    Promise.resolve().then(() => { ${source}\n }).then(
      () => postMessage({ channel: "exit", code: 0 }),
      (error) => { write("stderr", [error?.stack ?? error]); postMessage({ channel: "exit", code: 1 }); }
    );
  `;
  const url = URL.createObjectURL(new Blob([workerSource], { type: "text/javascript" }));

  return new Promise((resolve) => {
    const worker = new Worker(url);
    let stdout = "";
    let stderr = "";
    const timer = setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      const message = `Execution stopped after ${timeoutMs}ms.\n`;
      stderr += message;
      callbacks.stderr?.(message);
      resolve({ exitCode: 124, stdout, stderr });
    }, timeoutMs);

    worker.onmessage = (event: MessageEvent<{ channel: string; text?: string; code?: number }>) => {
      if (event.data.channel === "stdout" && event.data.text) {
        stdout += event.data.text;
        callbacks.stdout?.(event.data.text);
      } else if (event.data.channel === "stderr" && event.data.text) {
        stderr += event.data.text;
        callbacks.stderr?.(event.data.text);
      } else if (event.data.channel === "exit") {
        clearTimeout(timer);
        worker.terminate();
        URL.revokeObjectURL(url);
        resolve({ exitCode: event.data.code ?? 0, stdout, stderr });
      }
    };
  });
}
