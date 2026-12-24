import { useRef } from 'react';
import { cyclingFacts, fixedFacts } from '../data/facts';
import { useCycle } from '../hooks/useCycle';
import CountUp from './common/CountUp';

const STEP = 3000; // One place changes at each step, in turn

/**
 * The venue at a glance: two figures, and two places that cycle through its
 * features. Every item stays in the page and only one per place is visible, so
 * the row keeps its height and translated text is never replaced.
 */
export default function Facts({ isPaused }) {
  const ref = useRef(null);
  const { step, hoverProps } = useCycle(ref, STEP, isPaused);

  return (
    <ul className="facts" ref={ref} {...hoverProps}>
      {fixedFacts.map(({ value, label }) => (
        <li key={value}>
          <strong>
            <CountUp value={value} />
          </strong>
          <span>{label}</span>
        </li>
      ))}
      {cyclingFacts.map((facts, place) => {
        // The first place changes on odd steps, the second on even ones
        const turns = Math.floor((step + 1 - place) / cyclingFacts.length);
        const current = turns % facts.length;
        const previous = turns > 0 ? (turns - 1) % facts.length : null;

        return (
          <li key={facts[0].value} className="fact-cycle">
            {facts.map(({ value, label }, i) => (
              <div key={value} className={i === current ? 'is-current' : i === previous ? 'is-leaving' : ''}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </li>
        );
      })}
    </ul>
  );
}
