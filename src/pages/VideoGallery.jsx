import GalleryFilters from '../components/common/GalleryFilters';
import VimeoEmbed from '../components/common/VimeoEmbed';
import SubpageHeader from '../components/SubpageHeader';
import { events } from '../data/events';
import { videos } from '../data/videos';
import { useGalleryFilter } from '../hooks/useGalleryFilter';

const GROUPS = [
  { id: 'venue', title: 'The Venue', videos: videos.filter((video) => !video.event) },
  ...events.map(({ id, title }) => ({ id, title, videos: videos.filter((video) => video.event === id) })),
].filter((group) => group.videos.length > 0);

const FILTERS = [
  { id: null, title: 'All Videos', count: videos.length },
  ...GROUPS.map((group) => ({ id: group.id, title: group.title, count: group.videos.length })),
];

export default function VideoGallery() {
  const [filter, selectFilter] = useGalleryFilter(FILTERS, '#videogallery');
  const groups = GROUPS.filter(({ id }) => filter.id === null || id === filter.id);

  return (
    <>
      <SubpageHeader title="Video Gallery" subtitle="Take a walk through the venue before you visit" />
      <section id="videogallery" className="video-gallery">
        <GalleryFilters label="Filter videos" filters={FILTERS} selectedId={filter.id} onSelect={selectFilter} />
        <div className="container">
          {groups.map((group) => (
            <div className="gallery-group" key={group.id}>
              <h2>{group.title}</h2>
              <div className="video-grid">
                {group.videos.map(({ vimeoId, title, playerTitle, length }) => (
                  <div key={vimeoId}>
                    <VimeoEmbed videoId={vimeoId} title={playerTitle} params={{ title: 0, byline: 0, portrait: 0 }} />
                    <div className="video-caption">
                      <h3>{title}</h3>
                      <span>
                        <i className="bi bi-clock"></i> <span>{length}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
