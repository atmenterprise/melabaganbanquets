import { useRef } from 'react';
import { useInView } from 'motion/react';
import { leafPath } from '../../utils/shapes';

const ring = (count, draw) =>
  Array.from({ length: count }, (_, i) => (
    <g key={i} transform={`rotate(${(360 / count) * i})`}>
      {draw}
    </g>
  ));

/** Round alpona floor drawing that draws itself when it scrolls into view. */
export function AlponaMedallion({ className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <svg
      ref={ref}
      className={`alpona-medallion ${isInView ? 'is-drawn' : ''} ${className}`}
      viewBox="-250 -250 500 500"
      aria-hidden="true"
    >
      <g className="alpona-ring">
        <circle r="13" pathLength="1" />
        {ring(8, <path d={leafPath([0, -20], [0, -66], 20)} pathLength="1" />)}
      </g>
      <g className="alpona-ring">
        <circle r="76" pathLength="1" />
        {ring(16, <path d="M-15 -78Q0 -112 15 -78" pathLength="1" />)}
        {ring(16, <circle className="alpona-dot" cy="-104" r="2.5" />)}
      </g>
      <g className="alpona-ring">
        <circle r="116" pathLength="1" />
        {ring(
          12,
          <>
            <path d={leafPath([0, -120], [0, -178], 30)} pathLength="1" />
            <path d={leafPath([0, -128], [0, -162], 13)} pathLength="1" />
            <path d="M31 -118C44 -140 44 -160 40 -176" pathLength="1" />
          </>,
        )}
      </g>
      <g className="alpona-ring">
        <circle r="190" pathLength="1" />
        {ring(
          24,
          <>
            <path d="M-24 -190C-16 -222 14 -226 12 -206C11 -197 1 -198 2 -206" pathLength="1" />
            <circle className="alpona-dot" cy="-236" r="3" />
          </>,
        )}
      </g>
    </svg>
  );
}

/** Short lotus and line that draws itself under a heading. */
export function AlponaLine() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 1 });

  return (
    <svg ref={ref} className={`alpona-line ${isInView ? 'is-drawn' : ''}`} viewBox="0 0 190 30" aria-hidden="true">
      <path d={leafPath([20, 26], [20, 3], 7)} pathLength="1" />
      <path d="M20 26C10 25 5 18 5 9C13 11 18 17 20 26C22 17 27 11 35 9C35 18 30 25 20 26Z" pathLength="1" />
      <path d="M44 24C60 24 62 12 72 12C81 12 80 24 72 23C67 22 69 17 73 18" pathLength="1" />
      <path d="M44 24H176" pathLength="1" />
      <circle className="alpona-dot" cx="184" cy="24" r="2.6" />
    </svg>
  );
}
