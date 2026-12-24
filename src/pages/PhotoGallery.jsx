import { lazy, Suspense, useState } from 'react';
import GalleryFilters from '../components/common/GalleryFilters';
import Photo from '../components/common/Photo';
import GalleryInstagram from '../components/GalleryInstagram';
import SubpageHeader from '../components/SubpageHeader';
import { events } from '../data/events';
import { galleryImages } from '../data/galleryImages';
import { useGalleryFilter } from '../hooks/useGalleryFilter';

const GalleryLightbox = lazy(() => import('../components/GalleryLightbox'));

const VENUE = { id: 'venue', title: 'The Venue', images: galleryImages.filter((image) => !image.events) };

// Every photo once, under the event it suits best
const ALL_GROUPS = [
  ...events.map(({ id, title }) => ({
    id,
    title,
    images: galleryImages.filter((image) => image.events?.[0] === id),
  })),
  VENUE,
];

/** All photos that suit one event, the best matches first, then the venue itself. */
function getEventGroups({ id, title }) {
  const best = galleryImages.filter((image) => image.events?.[0] === id);
  const others = galleryImages.filter((image) => image.events?.indexOf(id) > 0);
  return [{ id, title, images: [...best, ...others] }, VENUE];
}

const FILTERS = [
  { id: null, title: 'All Photos', groups: ALL_GROUPS, count: galleryImages.length },
  ...events.map((event) => {
    const groups = getEventGroups(event);
    return { id: event.id, title: event.title, groups, count: groups[0].images.length };
  }),
];

/** Widen one or two photos, so that a group fills complete rows of three or two. */
function getWideClass(index, total) {
  const isWide = (index === 0 && total % 3 !== 0) || (index === 3 && total % 3 === 1);
  const isWideOnTablet = index === 0 && total % 2 === 1;
  return `${isWide ? 'is-wide' : ''} ${isWideOnTablet ? 'is-wide-tablet' : ''}`;
}

export default function PhotoGallery() {
  const [filter, selectFilter] = useGalleryFilter(FILTERS, '#photogallery');
  const [openIndex, setOpenIndex] = useState(null);
  const images = filter.groups.flatMap((group) => group.images);

  return (
    <>
      <SubpageHeader title="Photo Gallery" subtitle="Our hall, our lawn, and the celebrations they become" />
      <section id="photogallery" className="photo-gallery">
        <GalleryFilters
          label="Filter photos by event"
          filters={FILTERS}
          selectedId={filter.id}
          onSelect={selectFilter}
        />
        <div className="container">
          {filter.groups.map((group) => (
            <div className="gallery-group" key={`${filter.id}-${group.id}`}>
              <h2>{group.title}</h2>
              <div className="photo-grid">
                {group.images.map((image, index) => (
                  <button
                    type="button"
                    className={`tile ${getWideClass(index, group.images.length)}`}
                    key={image.src}
                    onClick={() => setOpenIndex(images.indexOf(image))}
                  >
                    <Photo
                      src={image.src}
                      alt={`${image.title} - Melabagan Banquets`}
                      className={image.isWhole ? 'is-whole' : undefined}
                      sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    />
                    <span className="tile-label">
                      <strong>{image.title}</strong>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        {openIndex !== null && (
          <Suspense fallback={null}>
            <GalleryLightbox images={images} index={openIndex} onClose={() => setOpenIndex(null)} />
          </Suspense>
        )}
      </section>
      <GalleryInstagram />
    </>
  );
}
