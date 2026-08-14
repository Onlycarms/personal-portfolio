/**
 * Batch convert all project PNG screenshots to WebP format.
 * Keeps originals intact. Run once: node scripts/optimize-images.mjs
 */
import { createRequire } from "module";
import { readdir, stat } from "fs/promises";
import { join, extname, basename } from "path";
import { existsSync } from "fs";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const PUBLIC_DIR = join(process.cwd(), "public");

// Directories containing project screenshots
const PROJECT_DIRS = [
  "3d-project",
  "bellsoft-project",
  "garage-project",
  "gellines-project",
  "jobpinas-project",
  "kiosk-project",
  "mavs-project",
  "silangan-project",
  "ticketing-project",
];

async function convertPngsInDir(dirPath) {
  let files;
  try {
    files = await readdir(dirPath);
  } catch {
    console.log(`  ⚠ Skipped (not found): ${dirPath}`);
    return { converted: 0, savedBytes: 0 };
  }

  let converted = 0;
  let savedBytes = 0;

  for (const file of files) {
    if (extname(file).toLowerCase() !== ".png") continue;

    const inputPath = join(dirPath, file);
    const outputPath = join(dirPath, basename(file, ".png") + ".webp");

    if (existsSync(outputPath)) {
      console.log(`  ⏭ Already exists: ${basename(outputPath)}`);
      continue;
    }

    const inputStat = await stat(inputPath);

    await sharp(inputPath)
      .webp({ quality: 82 })
      .toFile(outputPath);

    const outputStat = await stat(outputPath);
    const saved = inputStat.size - outputStat.size;
    const pctSaved = ((saved / inputStat.size) * 100).toFixed(1);

    console.log(
      `  ✓ ${file} → ${basename(outputPath)} (${(inputStat.size / 1024).toFixed(0)}KB → ${(outputStat.size / 1024).toFixed(0)}KB, -${pctSaved}%)`
    );

    converted++;
    savedBytes += saved;
  }

  return { converted, savedBytes };
}

async function main() {
  console.log("🖼️  Converting project PNGs to WebP...\n");

  let totalConverted = 0;
  let totalSaved = 0;

  for (const dir of PROJECT_DIRS) {
    const dirPath = join(PUBLIC_DIR, dir);
    console.log(`📁 ${dir}/`);
    const { converted, savedBytes } = await convertPngsInDir(dirPath);
    totalConverted += converted;
    totalSaved += savedBytes;
  }

  console.log(`\n✅ Done! Converted ${totalConverted} images.`);
  console.log(`💾 Total saved: ${(totalSaved / 1024 / 1024).toFixed(2)} MB`);
}

main().catch(console.error);
