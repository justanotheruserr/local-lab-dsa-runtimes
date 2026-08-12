import { type RunResult, type RuntimeCallbacks } from "./types";
export declare class CppSession {
    private readonly host;
    private readonly programUrl;
    private started;
    private stdout;
    private stderr;
    constructor(program: Uint8Array, callbacks?: RuntimeCallbacks);
    start(): Promise<RunResult>;
    writeInput(text: string): Promise<void>;
    writeLine(text: string): Promise<void>;
    closeInput(): Promise<void>;
    stop(): void;
}
export declare function compileCpp(source: string, callbacks?: RuntimeCallbacks): Promise<CppSession>;
export declare function runCpp(source: string, stdin?: string, callbacks?: RuntimeCallbacks): Promise<RunResult>;
