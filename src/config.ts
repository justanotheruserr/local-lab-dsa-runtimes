export const VERSION = "0.2.0";
export const GITHUB_OWNER = "justanotheruserr";
export const GITHUB_REPOSITORY = "local-lab-dsa-runtimes";
export const RELEASE_REF = `v${VERSION}`;

export const RAW_BASE_URL =
  `https://raw.githubusercontent.com/${GITHUB_OWNER}/${GITHUB_REPOSITORY}/${RELEASE_REF}`;
export const CDN_BASE_URL =
  `https://cdn.jsdelivr.net/gh/${GITHUB_OWNER}/${GITHUB_REPOSITORY}@${RELEASE_REF}`;

export const ASSETS = {
  clang: {
    url: `${CDN_BASE_URL}/assets/clang.wasm.gz`,
    sha256: "186e17d42f824eddc682a07fb8f9c3d1e4915da1b3cc63869d9e69f453dd41d3",
    uncompressedSha256: "2a466f0e990329d3230b869d04fc20803eae96a7feb3a3f6c93e25a77b8aed1d",
    compression: "gzip"
  },
  linker: {
    url: `${CDN_BASE_URL}/assets/wasm-ld.wasm.gz`,
    sha256: "afc023f6ff86c6fd38583c203eeef96db10b02c45ddaaa70399628c43e597329",
    uncompressedSha256: "36419ed202011765222098d7701218378b67f634d50f0a4625059ae2c9860f48",
    compression: "gzip"
  },
  cppFileSystem: {
    url: `${RAW_BASE_URL}/assets/clang-fs.tar.gz`,
    sha256: "7ed12063619882e4dfa710ab371fc91848b256f85a4075747e8bd5c167902b50"
  },
  javaTools: {
    url: `${RAW_BASE_URL}/assets/tools.jar`,
    sha256: "d7c44c575209ffec22ed6ca40f2a3ef0e0b710c303d1bf8c51cbc937ea29942a"
  }
} as const;

export const PYODIDE = {
  version: "0.27.7",
  scriptUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js",
  indexUrl: "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"
} as const;

export const CHEERPJ = {
  version: "4.3",
  scriptUrl: "https://cjrtnc.leaningtech.com/4.3/loader.js"
} as const;
