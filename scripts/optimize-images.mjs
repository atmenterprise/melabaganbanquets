/**
 * Creates the WebP copies used by src/components/common/Photo.jsx, with the
 * colours and crops from photo-grades.mjs. The original JPGs are not changed.
 * Run `npm run images` after adding or replacing a JPG in public/img/web, or
 * after changing a setting. The first page tiles get their own straightened and
 * centred copies in public/img/web/tiles, with the settings from tile-photos.mjs.
 */
import { mkdir, readdir } from 'node:fs/promises';
import { basename, join } from 'node:path';
import sharp from 'sharp';
import { getCrop, getGrade, getTurn, gradePixels } from './photo-grades.mjs';
import { straightenTile, TILES } from './tile-photos.mjs';

const ROOT = 'public/img/web';
const TILE_ROOT = `${ROOT}/tiles`;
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

/** Blur the `areas` of a photo, each [left, top, right, bottom] in percent. */
async function soften(input, areas) {
  const upright = await sharp(input).rotate().png({ compressionLevel: 1 }).toBuffer();
  const { width, height } = await sharp(upright).metadata();
  const patches = areas.map(async ([x1, y1, x2, y2]) => {
    const left = Math.round((x1 / 100) * width);
    const top = Math.round((y1 / 100) * height);
    const area = { left, top, width: Math.round((x2 / 100) * width) - left, height: Math.round((y2 / 100) * height) - top };
    return { input: await sharp(upright).extract(area).blur(width / 80).png().toBuffer(), left, top };
  });
  return sharp(upright).composite(await Promise.all(patches)).png({ compressionLevel: 1 }).toBuffer();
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
  gradePixels(data, getGrade(id));

  await Promise.all(
    WIDTHS.map((width) =>
      sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } })
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(input.replace(/\.jpg$/, `-${width}.webp`)),
    ),
  );
}

const tiles = Object.entries(TILES);
const TILE_LOOK = { contrast: 0.18, colours: { red: 1.05, yellow: 1, green: 0.85, blue: 0.9, purple: 0.9 } };
await mkdir(TILE_ROOT, { recursive: true });

for (const [id, { from = id, corners, soften: areas, ...own }] of tiles) {
  const settings = { ...TILES[from], ...own };
  // Full tonal range first: the darkest parts become black, the brightest white
  const input = join(ROOT, 'gallery', `${from}.jpg`);
  const { data, info } = await sharp(areas ? await soften(input, areas) : input)
    .rotate()
    .removeAlpha()
    .normalise({ lower: 0.5, upper: 99.5 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const tile = straightenTile(data, info.width, info.height, corners);
  gradePixels(tile.data, { ...TILE_LOOK, ...settings, colours: { ...TILE_LOOK.colours, ...settings.colours } });

  await Promise.all(
    WIDTHS.map((width) =>
      sharp(tile.data, { raw: { width: tile.width, height: tile.height, channels: 3 } })
        .resize({ width, withoutEnlargement: true })
        .sharpen({ sigma: 0.8, m1: 0.4, m2: 1.6 })
        .webp({ quality: 82 })
        .toFile(join(TILE_ROOT, `${id}-${width}.webp`)),
    ),
  );
}

const photoCount = files.length + tiles.length;
console.log(`Created ${photoCount * WIDTHS.length} images: ${files.length} photos and ${tiles.length} home page tiles.`);
