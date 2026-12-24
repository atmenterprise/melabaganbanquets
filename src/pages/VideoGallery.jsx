import VimeoEmbed from '../components/common/VimeoEmbed';
import SubpageHeader from '../components/SubpageHeader';
import { siteConfig } from '../config';

export default function VideoGallery() {
  return (
    <>
      <SubpageHeader title="Video Gallery" subtitle="Take a walk through the venue before you visit" />
      <section id="videogallery" className="video-gallery">
        <div className="container">
          <h2>{siteConfig.title} Walk Through</h2>
          <VimeoEmbed
            videoId="1043938587"
            title="Melabagan Banquets Site Walkthrough"
            params={{ title: 0, byline: 0, portrait: 0 }}
          />
          <div className="video-grid">
            <div>
              <h3>Aerial & Drone Footage</h3>
              <VimeoEmbed videoId="1043938617" title="Melabagan Banquets Aerial View" />
            </div>
            <div>
              <h3>Ayush & Meghana Engagement</h3>
              <VimeoEmbed videoId="1130382537" title="Ayush & Meghana Engagement Story at Melabagan Banquets" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
