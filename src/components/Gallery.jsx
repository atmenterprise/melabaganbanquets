import { Link } from 'react-router-dom';
import { galleryImages } from '../data/galleryImages';
import { videos } from '../data/videos';
import Photo from './common/Photo';
import SectionHeading from './common/SectionHeading';

const GALLERIES = [
  {
    to: '/photogallery',
    title: 'Photo Gallery',
    text: `${galleryImages.length} photos of the hall, the lawn and our decorations`,
    action: 'Explore Collection',
    image: '/img/web/tiles/photo-cover.jpg',
    alt: 'Entrance with hanging flowers and bright drapes, leading to a Ganesha idol',
  },
  {
    to: '/videogallery',
    title: 'Video Gallery',
    text: `${videos.length} videos, with a venue walk through and drone footage`,
    action: 'Play Showcase',
    image: '/img/web/tiles/video-cover.jpg',
    alt: 'Lawn set with tables under a canopy of drapes and fairy lights',
    isVideo: true,
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <SectionHeading title="Experience the Magic of Melabagan Banquets" />
        <div className="gallery-cards">
          {GALLERIES.map(({ to, title, text, action, image, alt, isVideo }) => (
            <Link key={to} to={to} className="gallery-card">
              <span className="tile">
                <Photo src={image} alt={alt} sizes="(max-width: 760px) 100vw, 50vw" />
                {isVideo && (
                  <span className="gallery-play">
                    <i className="bi bi-play-fill"></i>
                  </span>
                )}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="btn btn-outline">
                <span>{action}</span> <i className="bi bi-arrow-right"></i>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
