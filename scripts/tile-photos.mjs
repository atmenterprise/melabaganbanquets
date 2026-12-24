/**
 * Settings for the photos in the first page tiles; the features section uses the hall
 * photo (6) too, and the gallery section has some of its own at the end. Each tile photo gets its own
 * copy in public/img/web/tiles, so the photo gallery keeps the full pictures.
 *
 *   from    number of another photo here, to make a second crop with the same colours
 *   corners top left, top right, bottom right and bottom left of the part to keep,
 *           in percent of the original. They follow lines that are level or upright
 *           in the venue, so the copy is straight both ways, and they lie evenly
 *           around the subject, so it is in the centre
 *   neutral colour of something white or grey in the original, to remove the colour cast
 *   balance how much of the cast to remove, from 0 to 1 (some warmth is natural)
 *   soften  parts to blur, each [left, top, right, bottom] in percent of the original,
 *           such as a guest's name or face on a welcome board
 *   gain, lift, contrast, colours: see photo-grades.mjs
 */
export const TILES = {
  // Stage
  22: { corners: [[5, 6], [93, 9.1], [93, 82.5], [5, 82]], neutral: [223, 205, 175], balance: 0.12, gain: [1, 0.98, 1.05], lift: 1.12, colours: { red: 1.25, yellow: 1, purple: 1.1 } },
  16: { corners: [[9, 1.2], [99.5, 4.7], [99.5, 99.5], [9, 99]], neutral: [247, 219, 187], balance: 0.15, gain: [1, 0.98, 1.05], lift: 0.96, colours: { red: 1.05, yellow: 0.95 } },
  21: { corners: [[14, 1.2], [84, 0], [86, 86], [14, 86]], neutral: [218, 226, 221], colours: { red: 1.05 } },
  // Banquet hall
  6: { corners: [[39.4, 0], [85.7, 0], [86.3, 100], [38.6, 100]], neutral: [206, 126, 123], balance: 0.45, lift: 1.12, colours: { red: 0.7, blue: 0.4, purple: 0.35 } },
  25: { corners: [[26.2, 0], [75.8, 0.7], [75.8, 93.2], [26.2, 92.7]], neutral: [193, 150, 95], balance: 0.08, gain: [1, 0.98, 1.08], lift: 1.12, colours: { red: 1.05, yellow: 0.9 } },
  19: { corners: [[36.5, 0], [84, 1.7], [84.2, 93.2], [35.5, 92.5]], neutral: [205, 170, 100], balance: 0.1, gain: [1, 0.98, 1.1], lift: 1.1, colours: { yellow: 0.9 } },
  // Lawn
  20: { corners: [[32.5, 0], [82.5, 0], [82.5, 92], [32.5, 92]], neutral: [215, 200, 196], colours: { red: 1.05, purple: 1, green: 1 } },
  4: { corners: [[21.7, 0.3], [73.7, 0], [73.7, 99.7], [21.7, 100]], neutral: [214, 162, 100], balance: 0.45, lift: 1.12, colours: { red: 1.1, yellow: 1.05 } },
  23: { corners: [[18, 0], [84, 0], [84, 93], [18, 93]], neutral: [215, 185, 185], balance: 0.4, lift: 1.05, colours: { red: 1.1, purple: 0.95 } },
  // Mandap
  13: { corners: [[0, 6], [97.5, 5], [97.5, 65.5], [0, 65.5]], neutral: [213, 170, 115], balance: 0.35, lift: 1.04, colours: { red: 1.08, yellow: 0.95 } },
  17: { corners: [[3, 9.5], [94, 10.6], [94, 63], [3, 62]], neutral: [235, 218, 201], lift: 1.1, colours: { red: 1.05, purple: 0.9 } },
  2: { corners: [[4, 9.1], [96, 8.9], [96, 88.3], [4, 89.3]], neutral: [225, 182, 120], balance: 0.45, lift: 1.15, colours: { red: 1.05, yellow: 1.05 } },
  // Entrance
  14: { corners: [[6, 20], [100, 20], [100, 100], [6, 100]], neutral: [172, 155, 152], lift: 1.08, colours: { red: 1.05, purple: 0.85 } },
  24: { corners: [[9, 4], [100, 5.1], [100, 86.4], [9, 83.7]], neutral: [231, 233, 240], colours: { red: 1.08, yellow: 1.05 } },
  18: { corners: [[2, 14], [94, 14], [94, 94], [2, 94]], neutral: [212, 191, 110], balance: 0.35, lift: 1.05, colours: { red: 1.05, yellow: 0.95 } },
  // Home page gallery section (Gallery.jsx)
  // Both are cut above the watermark
  'photo-cover': { from: 7, corners: [[0, 0], [100, 0], [100, 74.4], [0, 74.4]], soften: [[29.4, 67.3, 36.2, 82], [62.7, 69.2, 68.9, 82]], colours: { red: 0.95, yellow: 0.88, purple: 0.8 } },
  'video-cover': { from: 8, corners: [[0, 0], [100, 0], [100, 74.4], [0, 74.4]], lift: 1.08, colours: { yellow: 0.95 } },
};

/** Copy the part between `corners` (in percent) into an upright rectangle. */
export function straightenTile(pixels, width, height, corners) {
  const [a, b, c, d] = corners.map(([x, y]) => [(x / 100) * (width - 1), (y / 100) * (height - 1)]);
  const length = ([x1, y1], [x2, y2]) => Math.hypot(x2 - x1, y2 - y1);
  const outWidth = Math.round((length(a, b) + length(d, c)) / 2);
  const outHeight = Math.round((length(a, d) + length(b, c)) / 2);

  // Perspective transform from the unit square to the four corners
  const [dx1, dy1] = [b[0] - c[0], b[1] - c[1]];
  const [dx2, dy2] = [d[0] - c[0], d[1] - c[1]];
  const [sx, sy] = [a[0] - b[0] + c[0] - d[0], a[1] - b[1] + c[1] - d[1]];
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / det;
  const h = (dx1 * sy - sx * dy1) / det;

  const out = Buffer.alloc(outWidth * outHeight * 3);
  for (let row = 0; row < outHeight; row++) {
    const v = row / (outHeight - 1);
    for (let column = 0; column < outWidth; column++) {
      const u = column / (outWidth - 1);
      const w = g * u + h * v + 1;
      const x = ((b[0] - a[0] + g * b[0]) * u + (d[0] - a[0] + h * d[0]) * v + a[0]) / w;
      const y = ((b[1] - a[1] + g * b[1]) * u + (d[1] - a[1] + h * d[1]) * v + a[1]) / w;
      const left = Math.min(width - 2, Math.max(0, Math.floor(x)));
      const top = Math.min(height - 2, Math.max(0, Math.floor(y)));
      const [fx, fy] = [x - left, y - top];
      const from = (top * width + left) * 3;
      const to = (row * outWidth + column) * 3;
      for (let i = 0; i < 3; i++) {
        const upper = pixels[from + i] * (1 - fx) + pixels[from + i + 3] * fx;
        const lower = pixels[from + i + width * 3] * (1 - fx) + pixels[from + i + width * 3 + 3] * fx;
        out[to + i] = Math.min(255, Math.max(0, Math.round(upper * (1 - fy) + lower * fy)));
      }
    }
  }
  return { data: out, width: outWidth, height: outHeight };
}
