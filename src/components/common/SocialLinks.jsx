import { siteConfig } from '../../config';

const LINKS = {
  facebook: { label: 'Facebook', icon: 'bi-facebook', url: siteConfig.facebookUrl },
  instagram: { label: 'Instagram', icon: 'bi-instagram', url: siteConfig.instagramUrl },
  whatsapp: { label: 'WhatsApp', icon: 'bi-whatsapp', url: siteConfig.whatsappUrl },
  reviews: { label: 'Google Reviews', icon: 'bi-google', url: siteConfig.googleReviewsUrl },
  maps: { label: 'Google Maps Location', icon: 'bi-geo-alt-fill', url: siteConfig.mapsUrl },
};

export default function SocialLinks({ names }) {
  return (
    <div className="social-links">
      {names.map((name) => {
        const { label, icon, url } = LINKS[name];
        return (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
            <i className={`bi ${icon}`}></i>
          </a>
        );
      })}
    </div>
  );
}
