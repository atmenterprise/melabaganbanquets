import { useEffect, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/**
 * Counts up every `interval` milliseconds, for content that changes by itself.
 * It rests while `ref` is off screen or under the mouse, while `isPaused`, and
 * for visitors who prefer reduced motion. Spread `hoverProps` on the element.
 */
export function useCycle(ref, interval, isPaused) {
  const isInView = useInView(ref);
  const isStill = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [step, setStep] = useState(0);
  const isRunning = isInView && !isStill && !isPaused && !isHovered;

  useEffect(() => {
    if (!isRunning) return undefined;
    const timer = setInterval(() => setStep((current) => current + 1), interval);
    return () => clearInterval(timer);
  }, [isRunning, interval]);

  const hoverProps = {
    onPointerEnter: (e) => setIsHovered(e.pointerType === 'mouse'),
    onPointerLeave: () => setIsHovered(false),
  };

  return { step, isInView, isStill, hoverProps };
}
