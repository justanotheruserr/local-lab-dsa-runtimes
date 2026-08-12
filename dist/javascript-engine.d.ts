import type { RunResult, RuntimeCallbacks } from "./types";
export declare function runJavaScript(source: string, stdin?: string, callbacks?: RuntimeCallbacks, timeoutMs?: number): Promise<RunResult>;
