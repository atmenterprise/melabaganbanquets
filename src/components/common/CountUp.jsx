import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

const DURATION = 1500;

/**
 * Figure such as "8,000+" that counts up the first time it is seen. The real
 * value is always in the page, for translation, search engines and screen
 * readers; the count runs in a separate element on top of it.
 */
export default function CountUp({ value }) {
  const ref = useRef(null);
  const countRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const isStill = useReducedMotion();
  const [isDone, setIsDone] = useState(false);
  const [, number, suffix] = value.match(/^([\d,.]+)(.*)$/) ?? [];
  const isCounting = Boolean(number) && isInView && !isStill && !isDone;

  useEffect(() => {
    if (!isCounting) return undefined;

    const target = Number(number.replaceAll(',', ''));
    const decimals = number.split('.')[1]?.length ?? 0;
    const format = new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    const start = performance.now();
    let frame;

    const step = (now) => {
      const progress = Math.min(1, Math.max(0, (now - start) / DURATION));
      countRef.current.textContent = format.format(target * (1 - (1 - progress) ** 4)) + suffix;
      if (progress < 1) frame = requestAnimationFrame(step);
      else setIsDone(true);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isCounting, number, suffix]);

  return (
    <span className={`count-up ${isCounting ? 'is-counting' : ''}`} ref={ref}>
      <span>{value}</span>
      {isCounting && <span className="count-up-running notranslate" translate="no" aria-hidden="true" ref={countRef} />}
    </span>
  );
}
