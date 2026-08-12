import type { RunResult, RuntimeCallbacks } from "./types";
interface PyodideRuntime {
    runPythonAsync(source: string): Promise<unknown>;
    setStdin(options: {
        stdin: () => string | null;
        isatty: boolean;
    }): void;
    setStdout(options: {
        batched: (text: string) => void;
    }): void;
    setStderr(options: {
        batched: (text: string) => void;
    }): void;
}
declare global {
    interface Window {
        loadPyodide?: (options: {
            indexURL: string;
        }) => Promise<PyodideRuntime>;
    }
}
export declare function runPython(source: string, stdin?: string, callbacks?: RuntimeCallbacks): Promise<RunResult>;
export {};
