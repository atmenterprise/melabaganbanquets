import { useEffect } from 'react';
import { siteConfig } from '../config';
import SectionDivider from './common/SectionDivider';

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
    <section id="gallery-insta" className="bg-dark">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <h2 className="section-heading">
              Share your moments with us{' '}
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="light">
                @melabaganbanquets
              </a>{' '}
              on <i className="bi bi-instagram"></i>
            </h2>
            <h4 className="text-muted">
              Tag us:{' '}
              <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="light">
                #melabaganbanquets
              </a>
            </h4>

            <SectionDivider />
          </div>
        </div>
      </div>
      <div className="container gallery-container">
        <div
          className="tagembed-widget"
          style={{ width: '100%', height: '100%' }}
          data-widget-id="2147071"
          data-tags="false"
          view-url="https://widget.tagembed.com/2147071"
        ></div>
      </div>
      <h4></h4>
      <h4 className="text-center">
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm page-scroll"
        >
          <i className="bi bi-instagram social-sm"></i> Follow us on Instagram
        </a>
      </h4>
    </section>
  );
}
