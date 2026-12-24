import { useEffect, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { siteConfig } from '../config';
import Facts from './Facts';
import HeroCollage from './HeroCollage';

const CELEBRATIONS = ['Wedding', 'Reception', 'Birthday', 'Annaprashan', 'Corporate Event'];
const STARS = ['bi-star-fill', 'bi-star-fill', 'bi-star-fill', 'bi-star-fill', 'bi-star-half'];

export default function Header() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isStill = useReducedMotion();

  useEffect(() => {
    if (isPaused || isStill) return undefined;
    const interval = setInterval(() => setIndex((current) => (current + 1) % CELEBRATIONS.length), 3000);
    return () => clearInterval(interval);
  }, [isPaused, isStill]);

  // The class stops every repeating animation on the page (see motifs.css)
  useEffect(() => {
    document.documentElement.classList.toggle('is-motion-paused', isPaused);
    return () => document.documentElement.classList.remove('is-motion-paused');
  }, [isPaused]);

  return (
    <header className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1 className="hero-headline">
            <span>Timeless memories for your perfect</span>{' '}
            <span className="hero-word">
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={CELEBRATIONS[index]}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.35 }}
                >
                  {CELEBRATIONS[index]}
                </m.span>
              </AnimatePresence>
            </span>
          </h1>
          <p className="hero-tagline">
            Where luxury meets celebration: Kolkata's newest luxury destination for life's grandest milestones.
          </p>

          <div className="btn-row">
            <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-red">
              <i className="bi bi-calendar-event"></i> <span>Schedule a Visit</span>
            </a>
            <a href={`tel:${siteConfig.phoneMain}`} className="btn btn-outline">
              <i className="bi bi-telephone"></i> <span>Call Venue</span>
            </a>
          </div>

          <a className="hero-rating" href={siteConfig.googleReviewsUrl} target="_blank" rel="noopener noreferrer">
            <span className="stars">
              {STARS.map((icon, i) => (
                <i key={i} className={`bi ${icon}`}></i>
              ))}
            </span>
            <span>4.5/5 Rated Venue</span>
          </a>
        </div>
        <HeroCollage isPaused={isPaused} onTogglePause={() => setIsPaused(!isPaused)} />
      </div>
      <div className="container">
        <Facts isPaused={isPaused} />
      </div>
    </header>
  );
}
