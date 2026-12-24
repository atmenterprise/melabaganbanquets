import { useRef } from 'react';
import { useInView } from 'motion/react';

const Flame = ({ x, y, delay = 0 }) => (
  <path
    className="event-art-flame loop"
    d={`M${x} ${y}C${x - 4} ${y - 3} ${x - 2} ${y - 7} ${x} ${y - 10}C${x + 2} ${y - 7} ${x + 4} ${y - 3} ${x} ${y}Z`}
    style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${delay}s` }}
  />
);

// Drawings by event id (see data/events.js), in a 64 x 64 box
const DRAWINGS = {
  weddings: {
    // Conch, blown at Bengali weddings
    paths: [
      'M12 34C10 20 22 9 36 12C50 15 55 28 47 38C41 46 30 50 14 56C17 48 13 42 12 34Z',
      'M22 32C20 24 28 18 35 21C42 24 41 33 34 34C29 34 28 28 32 27',
      'M14 56C24 46 34 44 44 40M36 12C40 8 46 6 52 7C52 13 49 17 46 19',
    ],
  },
  annaprashan: {
    // Bowl of rice pudding with a lit diya
    paths: [
      'M24 27H60C60 40 53 47 42 47C31 47 24 40 24 27Z',
      'M27 27C30 18 36 15 42 15C48 15 54 18 57 27M36 47L34 52H50L48 47',
      'M36 21H37M42 19H43M48 22H49M41 24H42',
      'M3 45C7 57 25 57 29 45C22 49 10 49 3 45Z',
    ],
    extra: <Flame x={16} y={44} />,
  },
  birthdays: {
    // Cake with three candles
    paths: [
      'M9 56V39H55V56ZM16 39V28H48V39M5 56H59',
      'M9 45Q15 51 20.5 45T32 45T43.5 45T55 45',
      'M23 28V20M32 28V18M41 28V20',
    ],
    extra: (
      <>
        <Flame x={23} y={18} />
        <Flame x={32} y={16} delay={-0.5} />
        <Flame x={41} y={18} delay={-0.9} />
      </>
    ),
  },
  corporate: {
    // Stage light and its beam
    paths: [
      'M17 13L37 6L43 22L23 29ZM30 9L26 3M40 14L45 12',
      'M24 32L12 57M42 25L56 57',
      'M12 57C22 61 46 61 56 57C46 53 22 53 12 57Z',
    ],
    extra: <path className="event-art-beam loop" d="M24 32L12 57C22 61 46 61 56 57L42 25Z" />,
  },
};

/** Small line drawing for an event card. It draws itself when it is seen. */
export default function EventArt({ name }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.4 });
  const isSeen = useInView(ref, { once: true, amount: 0.6 });
  const { paths, extra } = DRAWINGS[name];

  return (
    <span className={`event-art ${isSeen ? 'is-drawn' : ''} ${isInView ? '' : 'is-offscreen'}`} ref={ref}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        {paths.map((d, i) => (
          <path key={d} d={d} pathLength="1" style={{ transitionDelay: `${i * 0.25}s` }} />
        ))}
        <g className="event-art-extra">{extra}</g>
      </svg>
    </span>
  );
}
