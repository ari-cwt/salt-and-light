import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const INPUT_DIR = path.resolve("public");
const OUTPUT_DIR = path.resolve("public-optimized");
const MAX_WIDTH = 1200; // Adjust if you have full-width heroes (e.g., 1600)
const QUALITY = 80; // 75-82 is a good sweet spot for WebP
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

async function run() {
  const files = await walk(INPUT_DIR);
  let processed = 0;

  for (const filePath of files) {
    const ext = path.extname(filePath).toLowerCase();
    const relPath = path.relative(INPUT_DIR, filePath);
    const parsed = path.parse(relPath);
    const destDir = path.join(OUTPUT_DIR, parsed.dir);

    await fs.mkdir(destDir, { recursive: true });

    if (!EXTENSIONS.has(ext)) {
      // Copy non-raster assets (like .svg or .ico) as-is
      await fs.copyFile(filePath, path.join(destDir, parsed.base));
      continue;
    }

    const outFile = path.join(destDir, `${parsed.name}.webp`);

    await sharp(filePath)
      .rotate() // Respect EXIF orientation before stripping metadata
      .resize({
        width: MAX_WIDTH,
        withoutEnlargement: true, // Never upscale smaller images
      })
      .webp({ quality: QUALITY })
      .toFile(outFile);

    processed++;
  }

  console.log(`Done. Optimized ${processed} image(s) into ${OUTPUT_DIR}`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
