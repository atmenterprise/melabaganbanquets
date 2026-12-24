import { Link } from 'react-router-dom';
import Photo from './common/Photo';
import SectionHeading from './common/SectionHeading';

const TILES = [
  { image: '16', alt: 'Stage for the couple with a carved sofa under an arch of flowers', position: '50% 90%' },
  { image: 'flower-curtain', alt: 'Entrance with a curtain of hanging flowers and bright drapes' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <SectionHeading title="Experience the Magic of Melabagan Banquets" />
        <div className="gallery-mosaic">
          <Link to="/photogallery" className="tile tile-photos">
            <Photo
              src="/img/web/tiles/walkway.jpg"
              alt="Walkway with flower arches, pink drapes and fairy lights"
              position="50% 60%"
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
              <Photo src={`/img/web/tiles/${image}.jpg`} alt={alt} position={position} sizes="(max-width: 760px) 50vw, 25vw" />
            </Link>
          ))}
          <Link to="/videogallery" className="tile tile-videos">
            <Photo
              src="/img/web/tiles/canopy.jpg"
              alt="Pink and white drapes with fairy lights over the lawn"
              position="50% 60%"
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
