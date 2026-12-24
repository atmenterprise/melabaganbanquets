import { useEffect, useRef, useState } from 'react';
import { leafPath } from '../utils/shapes';
import { AlponaMedallion } from './common/Alpona';
import Logo from './Logo';
import Monogram from './Monogram';

const OPEN_AT = 1900; // The logo is complete and the page starts to show
const OPEN_DURATION = 1200; // Keep in sync with intro.css
const SKIP_DURATION = 250;
const SKIP_EVENTS = ['pointerdown', 'wheel', 'touchmove', 'keydown'];

const PETAL = leafPath([12, 2], [12, 30], 14);
const PETALS = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37 + 4) % 100}%`,
  animationDelay: `${((i * 7) % 22) * 0.045}s`,
  animationDuration: `${2 + ((i * 5) % 7) * 0.16}s`,
  '--size': `${18 + ((i * 11) % 5) * 5}px`,
  '--drift': `${((i * 13) % 9) * 16 - 64}px`,
  '--turn': `${180 + ((i * 17) % 6) * 70}deg`,
}));

/**
 * Full-screen opening, once per visit: the wreath logo grows on red, then the
 * red opens onto the page while the wreath moves to the navigation bar
 * (`targetRef`) and turns into the MB logo there. Any tap, scroll or key
 * skips it.
 */
export default function LogoIntro({ targetRef, onDone }) {
  const logoRef = useRef(null);
  const [phase, setPhase] = useState('drawing'); // 'drawing' | 'opening' | 'skipped'
  const [move, setMove] = useState(undefined);

  useEffect(() => {
    if (phase !== 'drawing') {
      const timer = setTimeout(onDone, phase === 'opening' ? OPEN_DURATION : SKIP_DURATION);
      return () => clearTimeout(timer);
    }

    const open = () => {
      const from = logoRef.current.getBoundingClientRect();
      const to = targetRef.current.getBoundingClientRect();
      setMove(`translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`);
      setPhase('opening');
    };
    const skip = () => setPhase('skipped');
    const timer = setTimeout(open, OPEN_AT);
    SKIP_EVENTS.forEach((name) => window.addEventListener(name, skip, { passive: true }));
    return () => {
      clearTimeout(timer);
      SKIP_EVENTS.forEach((name) => window.removeEventListener(name, skip));
    };
  }, [phase, targetRef, onDone]);

  return (
    <div className={`intro is-${phase}`} aria-hidden="true">
      <div className="intro-cover">
        <AlponaMedallion className="intro-alpona" />
        {PETALS.map((style) => (
          <svg key={style.left} className="intro-petal" viewBox="0 0 24 32" style={style}>
            <path d={PETAL} />
          </svg>
        ))}
      </div>
      <div className="intro-logo" ref={logoRef} style={{ transform: move }}>
        <Logo hasShimmer />
        {phase === 'opening' && <Monogram isAnimated />}
      </div>
    </div>
  );
}
