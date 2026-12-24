import { useRef } from 'react';
import { useInView } from 'motion/react';

const UNIT_WIDTH = 260;
const UNITS = Array.from({ length: 10 }, (_, i) => i);
const DIP = 34;
const BULBS = Array.from({ length: 6 }, (_, i) => {
  const t = (i + 0.5) / 6;
  return { x: t * UNIT_WIDTH, y: 4 + 4 * DIP * t * (1 - t) };
});

/** String of warm lights across the top of the parent, switched on one by one. */
export default function StringLights() {
  const ref = useRef(null);
  const isInView = useInView(ref);
  const isSeen = useInView(ref, { once: true, amount: 0.8 });

  return (
    <div className={`string-lights ${isSeen ? 'is-lit' : ''} ${isInView ? '' : 'is-offscreen'}`} ref={ref} aria-hidden="true">
      {UNITS.map((unit) => (
        <svg key={unit} width={UNIT_WIDTH} height="64" viewBox={`0 0 ${UNIT_WIDTH} 64`}>
          <path d={`M0 4Q${UNIT_WIDTH / 2} ${4 + 2 * DIP} ${UNIT_WIDTH} 4`} />
          {BULBS.map(({ x, y }, i) => (
            <g key={x} transform={`translate(${x} ${y})`}>
              <path d="M0 0V5" />
              <circle cy="10" r="5" className="bulb" />
              {/* Only some bulbs twinkle, which looks calmer and costs less */}
              <g className="bulb-lit" style={{ transitionDelay: `${((unit * 6 + i) % 36) * 0.05}s` }}>
                <g
                  className={(unit + i) % 3 === 0 ? 'bulb-twinkle loop' : ''}
                  style={{ animationDelay: `${((unit * 5 + i * 3) % 7) * -0.6}s` }}
                >
                  <circle cy="10" r="13" className="bulb-glow" />
                  <circle cy="10" r="5" className="bulb-core" />
                </g>
              </g>
            </g>
          ))}
        </svg>
      ))}
    </div>
  );
}
