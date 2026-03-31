import { cpSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";

const sourceRoot = resolve(process.cwd(), "src");
const distRoot = resolve(process.cwd(), "dist");

function copyCssFiles(currentDir) {
  for (const entry of readdirSync(currentDir)) {
    const sourcePath = join(currentDir, entry);
    const entryStats = statSync(sourcePath);

    if (entryStats.isDirectory()) {
      copyCssFiles(sourcePath);
      continue;
    }

    if (extname(sourcePath) !== ".css") {
      continue;
    }

    const relativePath = relative(sourceRoot, sourcePath);
    const outputPath = join(distRoot, relativePath);

    mkdirSync(dirname(outputPath), { recursive: true });
    cpSync(sourcePath, outputPath);
  }
}

copyCssFiles(sourceRoot);
