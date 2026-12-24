/**
 * Colour and crop settings that give the venue photos one warm, natural look. They are
 * applied to the WebP copies only; the original JPGs are never changed.
 *
 *   gain     multiplies red, green and blue, to remove a colour cast
 *   lift     brightens (above 1) or darkens (below 1) the mid tones
 *   contrast deepens the shadows and brightens the highlights, from 0 (unchanged) to 1
 *   colours  strength of each colour range: 0 is grey, 1 unchanged, above 1 richer
 *   turn     degrees to turn clockwise, to straighten a tilted photo
 *   crop     part to keep, as fractions: [left, top, right, bottom]
 */
const DEFAULTS = {
  gain: [1, 1, 1],
  lift: 1.04,
  contrast: 0,
  balance: 0.7,
  colours: { red: 0.94, yellow: 0.8, green: 0.55, blue: 0.7, purple: 0.6 },
};

const GRADES = {
  1: { lift: 1 },
  2: { turn: 0.9, lift: 1.12, contrast: 0.3, colours: { red: 1.08, yellow: 1.05, green: 0.8 } },
  4: { lift: 1.12, contrast: 0.3, colours: { red: 1.1, yellow: 1.05, green: 0.75, purple: 0.9 } },
  5: { gain: [0.97, 1.07, 0.9], lift: 1.05, colours: { red: 0.55, yellow: 0.7, purple: 0.12, blue: 0.2 } },
  6: { gain: [0.98, 1.04, 0.95], lift: 1.12, contrast: 0.35, colours: { red: 0.85, yellow: 1.05, purple: 0.15, blue: 0.25 } },
  8: { lift: 1.06, colours: { green: 0.4 } },
  10: { gain: [1.02, 0.99, 1.06], colours: { yellow: 0.62 } },
  11: { lift: 1.1 },
  13: { gain: [1.0, 0.99, 1.06], lift: 1.1, contrast: 0.35, colours: { red: 1.08, yellow: 0.95, green: 0.8, blue: 0.9 } },
  14: { lift: 1.08, contrast: 0.3, colours: { red: 1.08, yellow: 1, green: 0.8, blue: 0.85, purple: 0.85 } },
  15: { gain: [1.0, 0.99, 1.06], colours: { yellow: 0.6 } },
  16: { gain: [0.98, 1, 1.05], lift: 1.06, contrast: 0.3, colours: { red: 1.1, yellow: 1, green: 0.85 } },
  17: { crop: [0, 0, 1, 0.57], lift: 1.14, contrast: 0.3, colours: { red: 1.08, yellow: 1.05, blue: 0.85, purple: 0.85 } },
  18: { crop: [0.03, 0.02, 0.97, 0.94], gain: [1, 0.98, 1.08], lift: 1.1, contrast: 0.3, colours: { red: 1.05, yellow: 0.9, blue: 1, purple: 0.85 } },
  19: { crop: [0.29, 0, 1, 0.93], gain: [1.01, 0.96, 1.14], lift: 1.12, contrast: 0.35, colours: { red: 1, yellow: 0.95 } },
  20: { crop: [0, 0, 1, 0.94], gain: [1.02, 1, 0.97], lift: 1.06, contrast: 0.35, colours: { red: 1.05, purple: 0.95, green: 0.9 } },
  21: { crop: [0.02, 0, 0.98, 0.86], lift: 1.1, contrast: 0.3, colours: { red: 1.08, yellow: 1, green: 0.85 } },
  22: { crop: [0, 0.07, 1, 0.82], gain: [0.98, 1, 1.05], lift: 1.06, contrast: 0.4, colours: { red: 1.15, yellow: 1.1, purple: 1 } },
  23: { crop: [0, 0, 1, 0.93], lift: 1.1, contrast: 0.35, colours: { red: 1.1, yellow: 1, green: 0.85, blue: 0.85, purple: 1 } },
  24: { crop: [0.08, 0.03, 0.98, 0.93], lift: 1.08, contrast: 0.3, colours: { red: 1.08, yellow: 1.05, green: 0.85, purple: 0.9 } },
  25: { crop: [0.212, 0.13, 0.752, 0.87], gain: [0.98, 1, 1.12], lift: 1.1, contrast: 0.35, colours: { red: 1.08, yellow: 0.95, purple: 0.9 } },
  26: { crop: [0, 0, 1, 0.93], gain: [1.01, 0.99, 1.02], lift: 1.02, colours: { yellow: 0.6, green: 0.6 } },
};

// Centre of each colour range on the colour wheel, in degrees
const RANGES = [
  ['red', 0],
  ['yellow', 48],
  ['green', 125],
  ['blue', 215],
  ['purple', 300],
  ['red', 360],
];

/** Strength for every hue, blended smoothly between the ranges. */
function buildStrengths(colours) {
  return Float32Array.from({ length: 361 }, (_, hue) => {
    const next = Math.max(
      1,
      RANGES.findIndex(([, centre]) => centre >= hue),
    );
    const [fromName, from] = RANGES[next - 1];
    const [toName, to] = RANGES[next];
    const t = (hue - from) / (to - from);
    return colours[fromName] * (1 - t) + colours[toName] * t;
  });
}

function getHue(r, g, b, max, delta) {
  if (max === r) return (60 * ((g - b) / delta) + 360) % 360;
  if (max === g) return 60 * ((b - r) / delta) + 120;
  return 60 * ((r - g) / delta) + 240;
}

/** Degrees to turn a photo clockwise. */
export const getTurn = (id) => GRADES[id]?.turn ?? 0;

/** Part of a photo to keep, in pixels for sharp's `extract`. */
export function getCrop(id, width, height) {
  const [left, top, right, bottom] = GRADES[id]?.crop ?? [0, 0, 1, 1];
  const x = Math.round(left * width);
  const y = Math.round(top * height);
  return { left: x, top: y, width: Math.round(right * width) - x, height: Math.round(bottom * height) - y };
}

/** Colour settings for a gallery photo. */
export const getGrade = (id) => GRADES[id] ?? {};

/** Exponents that turn the colour `neutral` grey without clipping the highlights. */
function getBalance(neutral, balance) {
  if (!neutral) return [1, 1, 1];
  const [r, g, b] = neutral;
  const grey = Math.log((0.299 * r + 0.587 * g + 0.114 * b) / 255);
  return neutral.map((value) => 1 + (grey / Math.log(value / 255) - 1) * balance);
}

/** Change raw RGB pixels in place. `neutral` and `balance` are explained in tile-photos.mjs. */
export function gradePixels(pixels, settings) {
  const { gain, lift, contrast, neutral, balance } = { ...DEFAULTS, ...settings };
  const strengths = buildStrengths({ ...DEFAULTS.colours, ...settings.colours });
  const powers = getBalance(neutral, balance);
  const curves = gain.map((value, channel) =>
    Float32Array.from({ length: 256 }, (_, i) => {
      const tone = Math.min(1, (i / 255) ** powers[channel] * value) ** (1 / lift);
      const steep = tone * tone * (3 - 2 * tone);
      return 255 * (tone + (steep - tone) * contrast);
    }),
  );

  for (let i = 0; i < pixels.length; i += 3) {
    const r = curves[0][pixels[i]];
    const g = curves[1][pixels[i + 1]];
    const b = curves[2][pixels[i + 2]];
    const max = Math.max(r, g, b);
    const delta = max - Math.min(r, g, b);
    const strength = delta > 0 ? strengths[Math.round(getHue(r, g, b, max, delta))] : 1;
    const grey = 0.299 * r + 0.587 * g + 0.114 * b;
    pixels[i] = Math.min(255, Math.max(0, grey + (r - grey) * strength));
    pixels[i + 1] = Math.min(255, Math.max(0, grey + (g - grey) * strength));
    pixels[i + 2] = Math.min(255, Math.max(0, grey + (b - grey) * strength));
  }
}
