import { defineConfig } from "tsdown";

export default defineConfig([
  {
    entry: ["./src/index.ts"],
    platform: "node",
    format: ["esm", "cjs"],
    dts: true,
    sourcemap: true,
  },
  {
    entry: ["./src/core.ts"],
    platform: "browser",
    format: ["esm", "cjs"],
    dts: true,
    minify: true,
    sourcemap: true,
  },
]);
