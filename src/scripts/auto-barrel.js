#!/usr/bin/env node

/**
 * Auto Barrel Generator (ESM version)
 * Skips:
 *   - app/          (Next.js app router pages)
 *   - .storybook/   (storybook config)
 */

import {
  readdirSync,
  existsSync,
  statSync,
  readFileSync,
  writeFileSync,
} from "fs";
import { extname, join, basename, resolve } from "path";

const EXTENSIONS = [".ts", ".tsx", ".js", ".jsx"];
const IGNORE = new Set(["index.ts", "index.tsx", "index.js", "index.jsx"]);

// ⛔ FOLDERS YOU WANT TO EXCLUDE FROM BARREL GENERATION
const IGNORE_FOLDERS = ["app", "stories"];

function isSourceFile(name) {
  const ext = extname(name);
  return EXTENSIONS.includes(ext) && !IGNORE.has(name);
}

function readDirSafe(dir) {
  try {
    return readdirSync(dir);
  } catch {
    return [];
  }
}

function shouldIgnoreFolder(folderPath) {
  return IGNORE_FOLDERS.some(
    (ignore) =>
      folderPath.includes(`\\${ignore}`) || folderPath.includes(`/${ignore}`),
  );
}

function createBarrelForDir(dir) {
  // Skip ignored folders
  if (shouldIgnoreFolder(dir)) {
    return;
  }

  const items = readDirSafe(dir);
  const files = items.filter((f) => isSourceFile(f));

  const subdirs = items
    .map((n) => join(dir, n))
    .filter((p) => existsSync(p) && statSync(p).isDirectory())
    .filter((p) => !shouldIgnoreFolder(p)); // ignore subdirs too

  const exports = [];

  // Process files
  for (const file of files) {
    const name = basename(file, extname(file));
    const filePath = `./${name}`;

    const content = readFileSync(join(dir, file), "utf8");
    const hasDefault = /export\s+default|module\.exports\s*=/.test(content);

    if (hasDefault) {
      exports.push(
        `export { default as ${toPascal(name)} } from '${filePath}';`,
      );
    } else {
      exports.push(`export * from '${filePath}';`);
    }
  }

  // Process subfolders
  for (const sd of subdirs) {
    createBarrelForDir(sd);

    const base = basename(sd);
    const barrelPath = `./${base}`;
    const sdItems = readDirSafe(sd);

    const sdHasExports =
      sdItems.some((it) => isSourceFile(it)) ||
      sdItems.includes("index.ts") ||
      sdItems.includes("index.tsx") ||
      sdItems.includes("index.js") ||
      sdItems.includes("index.jsx");

    if (sdHasExports) {
      exports.push(`export * from '${barrelPath}';`);
    }
  }

  // Write index.ts only if needed
  if (exports.length === 0) return;

  const indexPath = join(dir, "index.ts");

  const header =
    `// AUTO-GENERATED BARREL - ${new Date().toISOString()}\n` +
    `// Run scripts/auto-barrel.js to regenerate\n\n`;

  const content = header + exports.join("\n") + "\n";
  writeFileSync(indexPath, content, "utf8");

  console.log(`Wrote ${indexPath}`);
}

function toPascal(str) {
  return str
    .replace(/(^\w|-\w|_\w)/g, (m) => m.replace(/[-_]/, "").toUpperCase())
    .replace(/\W/g, "");
}

// Entrypoint
const target = process.argv[2] ? resolve(process.argv[2]) : process.cwd();
console.log("Generating barrels under:", target);

createBarrelForDir(target);

console.log("Done.");
