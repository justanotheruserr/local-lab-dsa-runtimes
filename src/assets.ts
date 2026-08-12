import { Archive } from "@obsidize/tar-browserify";
import type { BinaryWASIFS } from "@runno/wasi";
import { inflate } from "pako";

const CACHE_NAME = "local-lab-dsa-runtimes-v0.2.0";

function toHex(bytes: ArrayBuffer): string {
  return Array.from(new Uint8Array(bytes))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifySha256(
  bytes: ArrayBuffer,
  expected: string
): Promise<void> {
  if (!globalThis.crypto?.subtle) {
    throw new Error("Web Crypto is required to verify runtime assets.");
  }

  const actual = toHex(await crypto.subtle.digest("SHA-256", bytes));
  if (actual !== expected.toLowerCase()) {
    throw new Error(`Runtime asset integrity check failed. Expected ${expected} but received ${actual}.`);
  }
}

export async function fetchVerifiedAsset(
  url: string,
  sha256: string
): Promise<ArrayBuffer> {
  const cache = "caches" in globalThis ? await caches.open(CACHE_NAME) : null;
  const cached = cache ? await cache.match(url) : undefined;

  if (cached) {
    const bytes = await cached.arrayBuffer();
    await verifySha256(bytes, sha256);
    return bytes;
  }

  const response = await fetch(url, { mode: "cors" });
  if (!response.ok) {
    throw new Error(`Unable to download runtime asset: ${response.status} ${response.statusText}`);
  }

  const bytes = await response.arrayBuffer();
  await verifySha256(bytes, sha256);

  if (cache) {
    await cache.put(
      url,
      new Response(bytes.slice(0), {
        headers: { "content-type": response.headers.get("content-type") ?? "application/octet-stream" }
      })
    );
  }

  return bytes;
}

export async function fetchVerifiedGzipAsset(
  url: string,
  compressedSha256: string,
  uncompressedSha256: string
): Promise<ArrayBuffer> {
  const compressed = await fetchVerifiedAsset(url, compressedSha256);
  const inflated = inflate(new Uint8Array(compressed));
  const bytes = inflated.buffer.slice(
    inflated.byteOffset,
    inflated.byteOffset + inflated.byteLength
  ) as ArrayBuffer;
  await verifySha256(bytes, uncompressedSha256);
  return bytes;
}

export function bytesToBlobUrl(bytes: ArrayBuffer, type: string): string {
  return URL.createObjectURL(new Blob([bytes], { type }));
}

export async function extractTarGz(binary: ArrayBuffer): Promise<BinaryWASIFS> {
  let inflated: Uint8Array;
  try {
    inflated = inflate(new Uint8Array(binary));
  } catch {
    inflated = new Uint8Array(binary);
  }

  const fs: BinaryWASIFS = {};
  const archive = await Archive.extract(inflated);
  for (const entry of archive.entries) {
    if (!entry.isFile() || !entry.content) continue;
    const name = entry.fileName.startsWith("/") ? entry.fileName : `/${entry.fileName}`;
    const modified = new Date(entry.lastModified);
    fs[name] = {
      path: name,
      mode: "binary",
      content: entry.content,
      timestamps: { access: modified, modification: modified, change: modified }
    };
  }

  return fs;
}
