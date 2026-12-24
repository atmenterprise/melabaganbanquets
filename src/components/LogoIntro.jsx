import { useEffect, useState } from 'react';
import { leafPath } from '../utils/shapes';
import { AlponaMedallion } from './common/Alpona';
import Logo from './Logo';

const FONT_WAIT = 1000; // Longest wait for the logo font
const OPEN_AT = 2900; // The name has been readable for a while and the page starts to show
const OPEN_DURATION = 1600; // Keep in sync with intro.css
const SKIP_DURATION = 400; // Keep in sync with intro.css
const SKIP_EVENTS = ['pointerdown', 'wheel', 'touchmove', 'keydown'];

const PETAL = leafPath([12, 2], [12, 30], 14);
// Kept to the sides, away from the name: [left %, size in px, delay in s, fall in s]
const PETALS = [
  [5, 18, 0, 5.6],
  [88, 22, 0.3, 6.2],
  [16, 14, 0.9, 6.6],
  [95, 15, 1.1, 5.4],
  [10, 20, 1.7, 6],
  [80, 14, 0.6, 7],
  [23, 16, 0.2, 6.8],
  [91, 18, 1.9, 5.8],
].map(([left, size, delay, fall], i) => ({
  left: `${left}%`,
  animationDelay: `${delay}s`,
  animationDuration: `${fall}s`,
  '--size': `${size}px`,
  '--drift': `${((i * 5) % 7) * 12 - 36}px`,
  '--turn': `${120 + ((i * 7) % 5) * 40}deg`,
}));

/**
 * Full-screen opening, once per visit: the wreath logo grows on red and rests,
 * then it fades and the red dissolves onto the page. `onReveal` is called when
 * the page starts to show, `onDone` when the opening can be removed. Any tap,
 * scroll or key skips it.
 */
export default function LogoIntro({ onReveal, onDone }) {
  const [isFontReady, setIsFontReady] = useState(false);
  const [phase, setPhase] = useState('drawing'); // 'drawing' | 'opening' | 'skipped'

  // The name must not change font while it is visible
  useEffect(() => {
    if (phase !== 'drawing') return undefined;
    let isCurrent = true;
    const start = () => {
      if (isCurrent) setIsFontReady(true);
    };
    const timer = setTimeout(start, FONT_WAIT);
    document.fonts.load('64px "Rozha One"').then(start, start);
    return () => {
      isCurrent = false;
      clearTimeout(timer);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'drawing' || !isFontReady) return undefined;
    const timer = setTimeout(() => setPhase('opening'), OPEN_AT);
    return () => clearTimeout(timer);
  }, [phase, isFontReady]);

  useEffect(() => {
    if (phase !== 'drawing') return undefined;
    const skip = () => setPhase('skipped');
    SKIP_EVENTS.forEach((name) => window.addEventListener(name, skip, { passive: true }));
    return () => SKIP_EVENTS.forEach((name) => window.removeEventListener(name, skip));
  }, [phase]);

  useEffect(() => {
    if (phase === 'drawing') return undefined;
    onReveal();
    const timer = setTimeout(onDone, phase === 'opening' ? OPEN_DURATION : SKIP_DURATION);
    return () => clearTimeout(timer);
  }, [phase, onReveal, onDone]);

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
      <div className="intro-logo">{isFontReady && <Logo />}</div>
    </div>
  );
}
