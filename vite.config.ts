import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig(({ command }) => ({
  root: path.resolve(rootDir, "demo"),
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "hierarchy-diagram": path.resolve(rootDir, "src/index.ts"),
    },
  },
  base: command === "build" ? "/hierarchy-diagram/" : "/",
  build: {
    outDir: path.resolve(rootDir, "demo/dist"),
    emptyOutDir: true,
  },
}));
