import { useRef } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import { heroPhotos } from '../data/heroPhotos';
import Photo from './common/Photo';

// Fairy lights over the lawn photo: [left %, top %, size in px]
const LIGHTS = [
  [12, 12, 5],
  [26, 30, 4],
  [18, 48, 5],
  [33, 9, 4],
  [38, 44, 4],
  [58, 14, 5],
  [66, 36, 4],
  [79, 8, 4],
  [74, 52, 5],
  [90, 26, 5],
  [86, 44, 4],
  [55, 56, 4],
];

/**
 * Mosaic of the venue's spaces; a swipeable row on phones. The photos drift
 * slowly and the lawn's lights twinkle; the button pauses the whole header.
 */
export default function HeroCollage({ isPaused, onTogglePause }) {
  const ref = useRef(null);
  const isInView = useInView(ref);
  const isStill = useReducedMotion();

  return (
    <div className={`collage-frame ${isInView ? '' : 'is-offscreen'}`} ref={ref}>
      <ul className="collage">
        {heroPhotos.map(({ area, label, src, alt, position }, index) => (
          <li key={area} style={{ gridArea: area, animationDelay: `${index * 0.1}s` }}>
            <Link to="/photogallery">
              <span className="collage-drift loop" style={{ animationDelay: `${index * -5}s` }}>
                <Photo
                  src={src}
                  alt={alt}
                  position={position}
                  sizes="(max-width: 760px) 76vw, (max-width: 1120px) 50vw, 30vw"
                  priority={index < 2}
                />
              </span>
              {area === 'lawn' &&
                LIGHTS.map(([left, top, size], i) => (
                  <span
                    key={`${left}-${top}`}
                    className="fairy-light loop"
                    style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${i * -0.7}s` }}
                  />
                ))}
              <span className="collage-label">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
      {!isStill && (
        <button
          type="button"
          className="collage-pause"
          onClick={onTogglePause}
          aria-label={isPaused ? 'Play animations' : 'Pause animations'}
        >
          <i className={`bi ${isPaused ? 'bi-play-fill' : 'bi-pause-fill'}`}></i>
        </button>
      )}
    </div>
  );
}
