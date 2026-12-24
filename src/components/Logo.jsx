import { useRef } from 'react';
import { useInView } from 'motion/react';
import { halfLeafPath, leafPath } from '../utils/shapes';

/*
 * The upper branch of the wreath in a 500 x 500 box, traced from the original
 * logo. The lower branch is the same drawing turned by 180 degrees.
 */
const STEM = 'M440 220C432 178 414 158 385 140C345 114 305 92 262 88C205 84 150 104 118 128C100 142 90 156 82 172';
const LEAVES = [
  // [base, tip, width], ordered along the stem from its root
  [[418, 160], [386, 94], 13],
  [[398, 148], [316, 134], 12],
  [[384, 139], [346, 65], 15],
  [[352, 120], [286, 110], 12],
  [[322, 104], [272, 46], 14],
  [[270, 89], [246, 146], 17],
  [[244, 87], [222, 35], 17],
  [[222, 90], [180, 136], 16],
  [[188, 95], [136, 82], 13],
  [[142, 113], [156, 168], 15],
  [[118, 128], [64, 123], 14],
  [[104, 141], [116, 193], 14],
  [[92, 154], [55, 216], 20],
];
const TWIGS = [
  // [path, berry x, berry y]
  ['M432 186C424 164 420 150 415 136', 414, 132],
  ['M434 192C434 168 433 150 432 134', 432, 129],
  ['M437 202C441 176 443 156 443 137', 443, 131],
  ['M424 176C408 170 392 165 376 163', 370, 162],
  ['M430 186C410 184 392 184 374 185', 368, 186],
  ['M240 87C218 80 200 66 178 54', 173, 51],
  ['M226 80C214 70 206 58 199 48', 196, 43],
  ['M236 84C228 76 222 70 216 64', 212, 60],
  ['M190 95C174 100 160 104 146 116', 142, 119],
];

function Branch({ delay }) {
  const at = (index, total, start, span) => ({ animationDelay: `${(delay + start + (index / total) * span).toFixed(2)}s` });

  return (
    <>
      <path className="logo-stem" d={STEM} pathLength="1" style={{ animationDelay: `${delay}s` }} />
      {TWIGS.map(([path, x, y], i) => (
        <g key={path} className="logo-twig" style={at(i, TWIGS.length, 0.35, 0.7)}>
          <path d={path} />
          <circle cx={x} cy={y} r="5.5" />
        </g>
      ))}
      {LEAVES.map(([base, tip, width], i) => (
        <g
          key={tip.join()}
          className="logo-leaf"
          style={{ transformOrigin: `${base[0]}px ${base[1]}px`, ...at(i, LEAVES.length, 0.2, 0.9) }}
        >
          <path className="logo-leaf-light" d={leafPath(base, tip, width)} />
          <path className="logo-leaf-dark" d={halfLeafPath(base, tip, width)} />
        </g>
      ))}
    </>
  );
}

/**
 * Venue logo: the leaf wreath with the name inside. It draws itself the first
 * time it is seen. `hasShimmer` sends a golden light across the name.
 */
export default function Logo({ hasShimmer = false }) {
  const ref = useRef(null);
  const isSeen = useInView(ref, { once: true, amount: 0.3 });

  return (
    <span className="logo notranslate" translate="no" ref={ref}>
      <svg
        className={`logo-mark ${isSeen ? 'is-animated' : 'is-waiting'}`}
        viewBox="36 22 428 456"
        role="img"
        aria-label="Melabagan Banquets"
      >
        <g>
          <Branch delay={0} />
        </g>
        <g transform="rotate(180 250 250)">
          <Branch delay={0.15} />
        </g>
        <g className={`logo-name ${hasShimmer ? 'has-shimmer' : ''}`} textAnchor="middle">
          <text x="250" y="236" textLength="306" lengthAdjust="spacingAndGlyphs">
            Melabagan
          </text>
          <text x="250" y="294" textLength="232" lengthAdjust="spacingAndGlyphs">
            Banquets
          </text>
        </g>
        {hasShimmer && (
          <linearGradient id="logo-shimmer" gradientUnits="userSpaceOnUse" x1="-60" y1="180" x2="80" y2="220">
            <stop offset="0" stopColor="#fff" />
            <stop offset="0.5" stopColor="#f7a81b" />
            <stop offset="1" stopColor="#fff" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              from="0"
              to="480"
              begin="1s"
              dur="0.9s"
              fill="freeze"
            />
          </linearGradient>
        )}
      </svg>
    </span>
  );
}
