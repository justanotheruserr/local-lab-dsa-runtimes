import type { BinaryWASIFS } from "@runno/wasi";
export declare function verifySha256(bytes: ArrayBuffer, expected: string): Promise<void>;
export declare function fetchVerifiedAsset(url: string, sha256: string): Promise<ArrayBuffer>;
export declare function fetchVerifiedGzipAsset(url: string, compressedSha256: string, uncompressedSha256: string): Promise<ArrayBuffer>;
export declare function bytesToBlobUrl(bytes: ArrayBuffer, type: string): string;
export declare function extractTarGz(binary: ArrayBuffer): Promise<BinaryWASIFS>;
