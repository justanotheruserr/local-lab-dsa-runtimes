export type OutputHandler = (text: string) => void;

export interface RuntimeCallbacks {
  stdout?: OutputHandler;
  stderr?: OutputHandler;
}

export interface RunResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

export class CompilationError extends Error {
  readonly diagnostics: string;

  constructor(message: string, diagnostics: string) {
    super(message);
    this.name = "CompilationError";
    this.diagnostics = diagnostics;
  }
}
