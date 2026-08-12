import { type RunResult, type RuntimeCallbacks } from "./types";
declare global {
    interface Window {
        cheerpjInit(options?: object): Promise<void>;
        cheerpjCreateDisplay(width: number, height: number, parent?: HTMLElement): void;
        cheerpjAddStringFile(path: string, content: Uint8Array): void;
        cheerpjRunMain(mainClass: string, classPath: string, ...args: string[]): Promise<number>;
    }
}
export declare function runJava(source: string, stdin?: string, callbacks?: RuntimeCallbacks): Promise<RunResult>;
