import { siteConfig } from '../config';

/** Contact shortcuts fixed to the bottom of small screens. */
export default function MobileActionBar() {
  return (
    <div className="action-bar">
      <a href={`tel:${siteConfig.phoneMain}`}>
        <i className="bi bi-telephone-fill"></i> <span>Call</span>
      </a>
      <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
        <i className="bi bi-whatsapp"></i> <span>WhatsApp</span>
      </a>
      <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
        <i className="bi bi-calendar-event"></i> <span>Book a visit</span>
      </a>
    </div>
  );
}
