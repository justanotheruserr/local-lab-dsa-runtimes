# Local Lab DSA Runtimes

Browser-native runtime adapters built for data structures and algorithms practice. The repository replaces the prototype C++ interpreter with a real Clang, libc++ and WASI toolchain. It also replaces the Java regex runner with the real `javac` compiler and an OpenJDK-compatible browser runtime.

## Runtime coverage

| Language | Engine | DSA support | Input model |
| --- | --- | --- | --- |
| C++ | Clang 8, libc++ and WASI | C++17 containers, algorithms, recursion, classes and matrix code | Live terminal input through `CppSession.writeLine()` |
| Java | `javac` plus CheerpJ 4.3 | Collections, generics, priority queues, scanners and standard Java DSA code | Buffered input with host-side prompt replay |
| Python | Pyodide 0.27.7 | Python standard library and compatible pure-Python or Pyodide packages | Buffered input callback |
| JavaScript | Dedicated browser Worker | Native arrays, maps, sets, classes and async code | Buffered `prompt()` lines |
| HTML | Sandboxed iframe | Preview only | Browser form input |

## Use from a public CDN

```js
import {
  compileCpp,
  runJava,
  runPython,
  runJavaScript,
  mountHtmlPreview
} from "https://cdn.jsdelivr.net/gh/justanotheruserr/local-lab-dsa-runtimes@v0.2.0/dist/local-lab-dsa-runtimes.js";
```

Large WebAssembly and Java compiler assets are fetched from immutable GitHub tag URLs. Every asset is checked with SHA-256 before execution and cached in the browser. Clang and the linker are delivered as gzip-compressed files through jsDelivr then decompressed locally. This cuts their combined transfer from about 48 MB to about 16.6 MB.

## Interactive C++ example

```js
const session = await compileCpp(source, {
  stdout: (text) => terminal.write(text),
  stderr: (text) => terminal.write(text)
});

const completed = session.start();
terminal.onLine((line) => session.writeLine(line));
const result = await completed;
```

The page must send these headers because live standard input uses `SharedArrayBuffer`:

```text
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

## What “improved” means

This project does not claim to have invented a new C++ compiler or JVM. It packages proven browser runtimes behind one API, adds immutable GitHub-hosted assets, verifies their integrity, caches downloads and exposes a live terminal session for C++. That is the practical improvement over the earlier JSCPP and regex Java prototypes.

## Known limits

- C++ uses Clang 8 and C++17. Native operating-system APIs, sockets and threads are outside the WASI sandbox.
- CheerpJ is loaded from Leaning Technologies because its community runtime is not self-hostable under the free license. The adapter and `javac` tools archive are versioned here.
- Java prompt-time input should be implemented by the host UI with replay of accumulated input. The adapter accepts the accumulated buffer.
- Pyodide packages must be pure Python or available as Pyodide-compatible wheels.
- Full Clang requires an approximately 18.3 MB first download including the C++ filesystem. Later runs use Cache Storage and the in-memory toolchain is reused for the lifetime of the page.

## Development

```sh
npm install
npm run check
```

The source adapters are MIT licensed. Third-party compilers and runtime assets retain their original licenses. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
