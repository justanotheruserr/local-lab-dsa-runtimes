import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("all pinned runtime assets match their documented SHA-256", async () => {
  const expected = {
    "clang.wasm": "2a466f0e990329d3230b869d04fc20803eae96a7feb3a3f6c93e25a77b8aed1d",
    "clang.wasm.gz": "186e17d42f824eddc682a07fb8f9c3d1e4915da1b3cc63869d9e69f453dd41d3",
    "wasm-ld.wasm": "36419ed202011765222098d7701218378b67f634d50f0a4625059ae2c9860f48",
    "wasm-ld.wasm.gz": "afc023f6ff86c6fd38583c203eeef96db10b02c45ddaaa70399628c43e597329",
    "clang-fs.tar.gz": "7ed12063619882e4dfa710ab371fc91848b256f85a4075747e8bd5c167902b50",
    "tools.jar": "d7c44c575209ffec22ed6ca40f2a3ef0e0b710c303d1bf8c51cbc937ea29942a"
  };

  for (const [file, hash] of Object.entries(expected)) {
    const bytes = await readFile(new URL(`../assets/${file}`, import.meta.url));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash);
  }
});
