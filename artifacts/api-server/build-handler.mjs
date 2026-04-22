import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build as esbuild } from "esbuild";

globalThis.require = createRequire(import.meta.url);

const artifactDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(artifactDir, "../..");
const appEntry = path.resolve(artifactDir, "src/app.ts");
const outFile = path.resolve(rootDir, "api/index.js");

await esbuild({
  entryPoints: [appEntry],
  platform: "node",
  bundle: true,
  format: "cjs",
  outfile: outFile,
  logLevel: "info",
  external: [
    "*.node",
    "sharp",
    "better-sqlite3",
    "sqlite3",
    "canvas",
    "bcrypt",
    "argon2",
    "fsevents",
    "pg-native",
    "dtrace-provider",
    "isolated-vm",
    "lightningcss",
    "bufferutil",
    "utf-8-validate",
  ],
  sourcemap: false,
});

console.log("API handler built successfully → api/index.js");
