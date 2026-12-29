import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
// On restricted Windows hosts Vite cannot resolve real paths through pnpm junctions.
const shared = resolve("node_modules/.pnpm/node_modules");
const portable = process.platform === "win32" && existsSync(shared);
const peers = [
  "framer-motion",
  "motion-dom",
  "motion-utils",
  "scheduler",
  "tslib",
];
export default defineConfig({
  plugins: [react()],
  resolve: portable
    ? {
        preserveSymlinks: true,
        dedupe: ["react", "react-dom"],
        alias: Object.fromEntries(peers.map((k) => [k, resolve(shared, k)])),
      }
    : {},
  build: { assetsInlineLimit: 1500 },
});
