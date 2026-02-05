import sharp from 'sharp';
import { readdir, stat, mkdir } from 'fs/promises';
import { join, extname, basename } from 'path';

const INPUT_DIR = './public/images';
const OUTPUT_DIR = './public/images/optimized';

// Optimization settings
const JPEG_QUALITY = 80;
const PNG_QUALITY = 80;
const MAX_WIDTH = 1920;
const WEBP_QUALITY = 80;

async function optimizeImages() {
  console.log('Starting image optimization...\n');

  // Create output directory
  await mkdir(OUTPUT_DIR, { recursive: true });

  const files = await readdir(INPUT_DIR);
  const imageFiles = files.filter(f =>
    ['.jpg', '.jpeg', '.png', '.webp'].includes(extname(f).toLowerCase())
  );

  let totalOriginal = 0;
  let totalOptimized = 0;

  for (const file of imageFiles) {
    const inputPath = join(INPUT_DIR, file);
    const stats = await stat(inputPath);

    // Skip if it's a directory or already in optimized folder
    if (stats.isDirectory() || file.includes('optimized')) continue;

    const ext = extname(file).toLowerCase();
    const name = basename(file, ext);
    const originalSize = stats.size;
    totalOriginal += originalSize;

    try {
      const image = sharp(inputPath);
      const metadata = await image.metadata();

      // Resize if too large
      let pipeline = image;
      if (metadata.width > MAX_WIDTH) {
        pipeline = pipeline.resize(MAX_WIDTH, null, { withoutEnlargement: true });
      }

      // Output optimized JPEG/PNG
      let outputPath, optimizedSize;

      if (ext === '.png') {
        outputPath = join(OUTPUT_DIR, `${name}.png`);
        await pipeline.png({ quality: PNG_QUALITY, compressionLevel: 9 }).toFile(outputPath);
      } else {
        outputPath = join(OUTPUT_DIR, `${name}.jpg`);
        await pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toFile(outputPath);
      }

      // Also create WebP version
      const webpPath = join(OUTPUT_DIR, `${name}.webp`);
      await sharp(inputPath)
        .resize(MAX_WIDTH, null, { withoutEnlargement: true })
        .webp({ quality: WEBP_QUALITY })
        .toFile(webpPath);

      const optimizedStats = await stat(outputPath);
      const webpStats = await stat(webpPath);
      optimizedSize = optimizedStats.size;
      totalOptimized += optimizedSize;

      const savings = ((1 - optimizedSize / originalSize) * 100).toFixed(1);
      console.log(`✓ ${file}`);
      console.log(`  Original: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
      console.log(`  Optimized: ${(optimizedSize / 1024 / 1024).toFixed(2)} MB (${savings}% smaller)`);
      console.log(`  WebP: ${(webpStats.size / 1024 / 1024).toFixed(2)} MB\n`);

    } catch (error) {
      console.error(`✗ Error processing ${file}:`, error.message);
    }
  }

  console.log('='.repeat(50));
  console.log(`Total original: ${(totalOriginal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Total optimized: ${(totalOptimized / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Total savings: ${((1 - totalOptimized / totalOriginal) * 100).toFixed(1)}%`);
  console.log(`\nOptimized images saved to: ${OUTPUT_DIR}`);
}

optimizeImages().catch(console.error);
