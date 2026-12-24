import { useEffect } from 'react';
import { siteConfig } from '../config';
import { AlponaLine } from './common/Alpona';

const TAGEMBED_SCRIPT = 'https://widget.tagembed.com/embed.min.js';

export default function GalleryInstagram() {
  // Load the Tagembed script once, then re-initialise it whenever the widget is mounted again
  useEffect(() => {
    if (document.querySelector(`script[src="${TAGEMBED_SCRIPT}"]`)) {
      try {
        window.Tagembed?.init?.();
      } catch (error) {
        console.error('Tagembed re-init failed:', error);
      }
      return;
    }

    const script = document.createElement('script');
    script.src = TAGEMBED_SCRIPT;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section id="gallery-insta" className="instagram">
      <div className="container">
        <div className="instagram-heading">
          <div>
            <h2>Share your moments with us on Instagram</h2>
            <AlponaLine />
            <p>
              Follow{' '}
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
                @melabaganbanquets
              </a>{' '}
              and tag us:{' '}
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">
                #melabaganbanquets
              </a>
            </p>
          </div>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-red">
            <i className="bi bi-instagram"></i> <span>Follow us on Instagram</span>
          </a>
        </div>
        <div
          className="tagembed-widget"
          style={{ width: '100%', height: '100%' }}
          data-widget-id="2147071"
          data-tags="false"
          view-url="https://widget.tagembed.com/2147071"
        ></div>
      </div>
    </section>
  );
}
