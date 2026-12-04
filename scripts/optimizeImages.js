import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const inputDir = 'static/uploads';
const outputDir = 'static/optimized';

const quality = 82;
const maxWidth = 1920;

await fs.mkdir(outputDir, { recursive: true });

const files = await fs.readdir(inputDir);

for (const file of files) {
	const inputPath = path.join(inputDir, file);
	const outputName = `${path.parse(file).name}.webp`;
	const outputPath = path.join(outputDir, outputName);

	try {
		const metadata = await sharp(inputPath).metadata();

		if (!metadata.width || !metadata.height) continue;

		await sharp(inputPath)
			.rotate()
			.resize({
				width: maxWidth,
				withoutEnlargement: true
			})
			.webp({ quality })
			.toFile(outputPath);

		const original = await fs.stat(inputPath);
		const optimized = await fs.stat(outputPath);

		const reduction = ((1 - optimized.size / original.size) * 100).toFixed(1);

		console.log(
			`${file}: ${(original.size / 1024).toFixed(0)} KB → ` +
				`${(optimized.size / 1024).toFixed(0)} KB (${reduction}% smaller)`
		);
	} catch (error) {
		console.error(`Could not process ${file}:`, error.message);
	}
}
