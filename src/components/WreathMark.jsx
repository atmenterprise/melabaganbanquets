import { useScrollSteps } from '../hooks/useScrollSteps';
import { halfLeafPath, leafPath } from '../utils/shapes';

const RADIUS = 43;

/** Point at an angle in degrees, anticlockwise from the right, and a distance from the centre. */
const polar = (angle, distance) => {
  const radians = (angle * Math.PI) / 180;
  return [Math.cos(radians) * distance, -Math.sin(radians) * distance].map((value) => Math.round(value * 10) / 10);
};

/*
 * The upper branch of the logo wreath, redrawn with fewer and larger leaves so
 * that it stays clear at this size. The lower branch is the same drawing turned
 * by 180 degrees.
 */
const STEM = `M${polar(4, RADIUS)}A${RADIUS} ${RADIUS} 0 0 0 ${polar(158, RADIUS)}`;
const LEAVES = [
  // [base angle, tip angle, tip distance, width], ordered along the stem from its root
  [36, 62, 68, 13],
  [50, 82, 25, 11],
  [70, 95, 69, 14],
  [88, 120, 24, 11],
  [104, 128, 69, 14],
  [126, 157, 25, 11],
  [138, 160, 67, 13],
  [158, 189, 47, 14],
].map(([baseAngle, tipAngle, tipDistance, width]) => [polar(baseAngle, RADIUS), polar(tipAngle, tipDistance), width]);
const TWIGS = [
  // [base angle, berry angle, berry distance]
  [8, 15, 63],
  [12, 28, 65],
  [16, 38, 28],
].map(([baseAngle, berryAngle, distance]) => [polar(baseAngle, RADIUS), polar(berryAngle, distance)]);

/**
 * Small version of the logo wreath for the navigation bar. Its leaves
 * start in the gold of the footer logo and take on red as the page is scrolled,
 * on both branches at once, from the root to the tip. With `isAnimated` the wreath grows.
 */
export default function WreathMark({ isAnimated = false }) {
  const ripeLeaves = useScrollSteps(LEAVES.length);

  return (
    <svg className={`wreath ${isAnimated ? 'is-animated' : ''}`} viewBox="-70 -70 140 140" aria-hidden="true">
      {[0, 180].map((turn) => (
        <g key={turn} transform={`rotate(${turn})`}>
          <path className="wreath-stem" d={STEM} pathLength="1" />
          {TWIGS.map(([base, berry]) => (
            <g key={berry.join()} className="wreath-twig">
              <path d={`M${base}L${berry}`} />
              <circle cx={berry[0]} cy={berry[1]} r="4.2" />
            </g>
          ))}
          {LEAVES.map(([base, tip, width], i) => (
            <g
              key={tip.join()}
              className={`wreath-leaf ${i < ripeLeaves ? 'is-ripe' : ''}`}
              style={{ transformOrigin: `${base[0]}px ${base[1]}px`, animationDelay: `${0.2 + i * 0.09}s` }}
            >
              <g className="wreath-leaf-gold">
                <path d={leafPath(base, tip, width)} />
                <path d={halfLeafPath(base, tip, width)} />
              </g>
              <g className="wreath-leaf-ripe" style={{ transformOrigin: `${base[0]}px ${base[1]}px` }}>
                <path d={leafPath(base, tip, width)} />
                <path d={halfLeafPath(base, tip, width)} />
              </g>
              <path className="wreath-leaf-line" d={leafPath(base, tip, width)} />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
