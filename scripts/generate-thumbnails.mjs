// Writes 640px WebP thumbnails for wide screenshots so cards and galleries
// don't download full-size images. Run `npm run assets:thumbs` after adding
// or replacing an image in public/visuals.
import { chromium } from '@playwright/test';
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const THUMB_WIDTH = 640;
const source = resolve('public/visuals');
const output = resolve(source, 'thumbs');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH && { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }),
});
try {
  const page = await browser.newPage();
  for (const name of (await readdir(source)).filter(file => /\.(png|jpe?g)$/i.test(file) && file !== 'portfolio-social.png')) {
    await page.goto(pathToFileURL(resolve(source, name)).href);
    const data = await page.evaluate(async width => {
      const image = document.querySelector('img');
      await image.decode();
      if (image.naturalWidth <= 700) return null;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = Math.round(image.naturalHeight * width / image.naturalWidth);
      const context = canvas.getContext('2d');
      context.imageSmoothingQuality = 'high';
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL('image/webp', .8).split(',')[1];
    }, THUMB_WIDTH);
    if (!data) continue;
    const file = name.replace(/\.(png|jpe?g)$/i, '.webp');
    await writeFile(resolve(output, file), Buffer.from(data, 'base64'));
    console.log(`Generated public/visuals/thumbs/${file}`);
  }
} finally {
  await browser.close();
}
