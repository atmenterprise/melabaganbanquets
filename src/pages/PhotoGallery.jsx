import { lazy, Suspense, useState } from 'react';
import Photo from '../components/common/Photo';
import GalleryInstagram from '../components/GalleryInstagram';
import SubpageHeader from '../components/SubpageHeader';
import { galleryImages } from '../data/galleryImages';

const GalleryLightbox = lazy(() => import('../components/GalleryLightbox'));

export default function PhotoGallery() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <SubpageHeader title="Photo Gallery" subtitle="Our hall, our lawn, and the celebrations they become" />
      <section id="photogallery" className="photo-gallery">
        <div className="container photo-grid">
          {galleryImages.map((image, index) => (
            <button type="button" className="tile" key={image.src} onClick={() => setOpenIndex(index)}>
              <Photo
                src={image.src}
                alt={`${image.title} - Melabagan Banquets`}
                sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
              <span className="tile-label">
                <strong>{image.title}</strong>
              </span>
            </button>
          ))}
        </div>
        {openIndex !== null && (
          <Suspense fallback={null}>
            <GalleryLightbox index={openIndex} onClose={() => setOpenIndex(null)} />
          </Suspense>
        )}
      </section>
      <GalleryInstagram />
    </>
  );
}
