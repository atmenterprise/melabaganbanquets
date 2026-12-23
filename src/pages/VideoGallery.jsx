import { siteConfig } from '../config';
import VimeoEmbed from '../components/common/VimeoEmbed';
import SubpageHeader from '../components/SubpageHeader';

export default function VideoGallery() {
  return (
    <section className="bg-light-gallery no-padding" id="videogallery">
      <SubpageHeader title="Video Gallery" />

      <div className="video-gallery-section">
        <div className="container">
          {/* Featured Video: Site Walk Through */}
          <div className="video-featured-card">
            <div className="video-featured-header">
              <span className="video-section-subtitle">Featured Video</span>
              <h2 className="video-section-title">{siteConfig.title} Walk Through</h2>
            </div>

            <VimeoEmbed
              videoId="1043938587"
              title="Melabagan Banquets Site Walkthrough"
              params={{ title: 0, byline: 0, portrait: 0 }}
            />
          </div>

          {/* Grid of secondary videos */}
          <div className="video-grid-row">
            {/* Video 1: Drone Footage */}
            <div className="video-grid-card">
              <div className="video-title-bar">
                <span className="video-section-subtitle">Cinematic View</span>
                <h3 className="video-title">Aerial & Drone Footage</h3>
              </div>
              <VimeoEmbed videoId="1043938617" title="Melabagan Banquets Aerial View" />
            </div>

            {/* Video 2: Engagement Story */}
            <div className="video-grid-card">
              <div className="video-title-bar">
                <span className="video-section-subtitle">Celebrations</span>
                <h3 className="video-title">Ayush & Meghana Engagement</h3>
              </div>
              <VimeoEmbed videoId="1130382537" title="Ayush & Meghana Engagement Story at Melabagan Banquets" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
