import { leafPath } from '../utils/shapes';

const PETAL = leafPath([0, -16], [0, -64], 25);
const ANGLES = Array.from({ length: 8 }, (_, i) => i * 45);

/**
 * Small alpona flower for the navigation bar. The first `openPetals` of its
 * eight petals are filled, clockwise from the top. With `isAnimated` the
 * outline draws itself.
 */
export default function BloomMark({ openPetals, isAnimated = false }) {
  return (
    <svg className={`bloom ${isAnimated ? 'is-animated' : ''}`} viewBox="-68 -68 136 136" aria-hidden="true">
      {ANGLES.map((angle, i) => (
        <g key={angle} className={i < openPetals ? 'is-open' : ''} transform={`rotate(${angle})`}>
          <path className="bloom-fill" d={PETAL} />
          <path className="bloom-line" d={PETAL} pathLength="1" style={{ animationDelay: `${i * 0.07}s` }} />
          <circle className="bloom-dot" cy="-56" r="3.2" transform="rotate(22.5)" />
        </g>
      ))}
      <circle className="bloom-heart" r="9" />
    </svg>
  );
}
