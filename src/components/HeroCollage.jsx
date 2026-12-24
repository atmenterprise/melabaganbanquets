import { useRef } from 'react';
import { heroPhotos } from '../data/heroPhotos';
import { useCycle } from '../hooks/useCycle';
import Photo from './common/Photo';

const STEP = 2400; // One tile changes its photo at each step
const TURNS = [0, 3, 1, 4, 2]; // When each tile has its turn, so that changes jump around the mosaic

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

/** Photos of one tile. The new photo fades in over the previous one. */
function TilePhotos({ photos, changes, isNextNeeded, isPriority }) {
  const current = changes % photos.length;
  const previous = changes > 0 ? (changes - 1) % photos.length : null;
  const loaded = changes + (isNextNeeded ? 1 : 0); // The next photo loads shortly before its turn

  return photos.map(({ src, alt, position, hasLights }, i) => {
    if (i > loaded) return null;
    const state = i === current ? 'is-current' : i === previous ? 'is-previous' : '';

    return (
      <span
        key={src}
        className={`collage-slide ${state} ${i === current && changes > 0 ? 'is-entering' : ''}`}
        aria-hidden={i !== current}
      >
        <Photo
          src={src}
          alt={alt}
          position={position}
          sizes="(max-width: 760px) 76vw, (max-width: 1120px) 50vw, 30vw"
          priority={isPriority && i === 0}
        />
        {hasLights &&
          LIGHTS.map(([left, top, size], light) => (
            <span
              key={`${left}-${top}`}
              className="fairy-light loop"
              style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${light * -0.7}s` }}
            />
          ))}
      </span>
    );
  });
}

/**
 * Mosaic of the venue's spaces; a swipeable row on phones. The tiles take
 * turns to change their photo, and the photos drift slowly. The button pauses
 * the whole header.
 */
export default function HeroCollage({ isPaused, onTogglePause }) {
  const ref = useRef(null);
  const { step, isInView, isStill, hoverProps } = useCycle(ref, STEP, isPaused);

  return (
    <div className={`collage-frame ${isInView ? '' : 'is-offscreen'}`} ref={ref} {...hoverProps}>
      <ul className="collage">
        {heroPhotos.map(({ area, photos }, index) => {
          const position = step + heroPhotos.length - 1 - TURNS[index];
          const changes = Math.floor(position / heroPhotos.length);

          return (
            <li key={area} style={{ gridArea: area, animationDelay: `${index * 0.1}s` }}>
              <div className="collage-tile">
                <span className="collage-drift loop" style={{ animationDelay: `${index * -5}s` }}>
                  <TilePhotos
                    photos={photos}
                    changes={changes}
                    isNextNeeded={position % heroPhotos.length >= heroPhotos.length - 2}
                    isPriority={index < 2}
                  />
                </span>
              </div>
            </li>
          );
        })}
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
