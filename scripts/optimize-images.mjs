/**
 * Creates the WebP copies used by src/components/common/Photo.jsx, with the
 * colours and crops from photo-grades.mjs. The original JPGs are not changed.
 * Run `npm run images` after adding or replacing a JPG in public/img/web, or
 * after changing a setting.
 */
import { readdir } from 'node:fs/promises';
import { basename, join } from 'node:path';
import sharp from 'sharp';
import { getCrop, getTurn, gradePixels } from './photo-grades.mjs';

const ROOT = 'public/img/web';
const WIDTHS = [800, 1600]; // Keep in sync with Photo.jsx

/** Upright photo, turned by `degrees` and trimmed so that no empty corners show. */
async function straighten(input, degrees) {
  const upright = sharp(input).rotate();
  if (!degrees) return upright.png({ compressionLevel: 1 }).toBuffer();

  const { data, info } = await upright.png({ compressionLevel: 1 }).toBuffer({ resolveWithObject: true });
  const turned = await sharp(data).rotate(degrees).png({ compressionLevel: 1 }).toBuffer({ resolveWithObject: true });
  const slope = Math.sin((Math.abs(degrees) * Math.PI) / 180);
  const width = Math.floor(info.width - 2 * info.height * slope);
  const height = Math.floor(info.height - 2 * info.width * slope);
  const left = Math.round((turned.info.width - width) / 2);
  const top = Math.round((turned.info.height - height) / 2);
  return sharp(turned.data).extract({ left, top, width, height }).png({ compressionLevel: 1 }).toBuffer();
}

const files = (await readdir(ROOT, { recursive: true })).filter((file) => file.endsWith('.jpg'));

for (const file of files) {
  const input = join(ROOT, file);
  const id = basename(file, '.jpg');
  const photo = await straighten(input, getTurn(id));
  const { width, height } = await sharp(photo).metadata();
  const { data, info } = await sharp(photo)
    .extract(getCrop(id, width, height))
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  gradePixels(data, id);

  await Promise.all(
    WIDTHS.map((width) =>
      sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } })
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(input.replace(/\.jpg$/, `-${width}.webp`)),
    ),
  );
}

console.log(`Created ${files.length * WIDTHS.length} images from ${files.length} photos.`);
