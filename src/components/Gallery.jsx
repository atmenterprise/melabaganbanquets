import { Link } from 'react-router-dom';
import Photo from './common/Photo';
import SectionHeading from './common/SectionHeading';

const TILES = [
  { image: 21, alt: 'Floral mandap on the lawn', position: '50% 0%' },
  { image: 24, alt: 'Photo corner with marigold strings and umbrellas', position: '50% 40%' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <SectionHeading title="Experience the Magic of Melabagan Banquets" />
        <div className="gallery-mosaic">
          <Link to="/photogallery" className="tile tile-photos">
            <Photo
              src="/img/web/gallery/4.jpg"
              alt="Fairy lights and marigold drapes fanning out over the lawn"
              sizes="(max-width: 760px) 100vw, 60vw"
            />
            <span className="tile-label">
              <strong>Photo Gallery</strong>
              <span>
                Explore Collection <i className="bi bi-arrow-right"></i>
              </span>
            </span>
          </Link>
          {TILES.map(({ image, alt, position }) => (
            <Link key={image} to="/photogallery" className="tile">
              <Photo src={`/img/web/gallery/${image}.jpg`} alt={alt} position={position} sizes="(max-width: 760px) 50vw, 25vw" />
            </Link>
          ))}
          <Link to="/videogallery" className="tile tile-videos">
            <Photo
              src="/img/web/gallery/8.jpg"
              alt="Lawn dining area under a lit canopy"
              position="50% 20%"
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <i className="bi bi-play-circle-fill tile-play"></i>
            <span className="tile-label">
              <strong>Video Gallery</strong>
              <span>
                Play Showcase <i className="bi bi-arrow-right"></i>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
