/** SVG path for a pointed leaf or petal running from `base` to `tip`. */
export function leafPath([x1, y1], [x2, y2], width) {
  const [nx, ny] = normal(x1, y1, x2, y2, width);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return `M${x1} ${y1}Q${r(mx + nx)} ${r(my + ny)} ${x2} ${y2}Q${r(mx - nx)} ${r(my - ny)} ${x1} ${y1}Z`;
}

/** One side of the leaf above, used for its darker half. */
export function halfLeafPath([x1, y1], [x2, y2], width) {
  const [nx, ny] = normal(x1, y1, x2, y2, width);
  return `M${x1} ${y1}Q${r((x1 + x2) / 2 + nx)} ${r((y1 + y2) / 2 + ny)} ${x2} ${y2}Z`;
}

function normal(x1, y1, x2, y2, width) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  return [(-(y2 - y1) / length) * width, ((x2 - x1) / length) * width];
}

const r = (value) => Math.round(value * 10) / 10;
