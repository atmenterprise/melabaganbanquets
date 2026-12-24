import { useEffect, useState } from 'react';

const END_MARGIN = 4; // Scroll positions can stop a few pixels short of the end

/** How many of `steps` equal parts of the page have been scrolled, from 0 to `steps`. */
export function useScrollSteps(steps) {
  const [done, setDone] = useState(0);

  useEffect(() => {
    const update = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight - END_MARGIN;
      const progress = distance > 0 ? window.scrollY / distance : 1;
      setDone(Math.min(steps, Math.max(0, Math.floor(progress * steps))));
    };
    // The page height changes between pages and when the Instagram feed loads
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [steps]);

  return done;
}
