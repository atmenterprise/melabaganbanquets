import { siteConfig } from '../config';
import SectionHeading from './common/SectionHeading';

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3564.9109401911114!2d88.40282663135095!3d22.62079252419505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89f8a6db3f815%3A0x40441d6d4ffdb791!2sMelabagan%20Banquets!5e1!3m2!1sen!2sin!4v1735134277661!5m2!1sen!2sin';

const NEARBY = [
  { icon: 'bi-bank', place: 'Hindu Temple', detail: 'Within the premises' },
  { icon: 'bi-train-front', place: 'Dum Dum Train Station', detail: '5 - 10 minutes by Local Transportation' },
  { icon: 'bi-bus-front', place: 'Dum Dum Chattakol Bus Stop', detail: '2 minutes walk' },
  { icon: 'bi-airplane', place: 'Netaji Subhash Chandra Bose International Airport', detail: '20 - 30 minutes by car' },
  { icon: 'bi-bag-heart', place: 'Dum Dum Zudio fashion mall', detail: 'Opposite the venue.' },
  { icon: 'bi-film', place: 'PVR Diamond Plaza Mall', detail: '10 minutes by Local Transportation' },
  { icon: 'bi-heart-pulse', place: 'ILS Hospital, Dum Dum Nagerbazar branch', detail: '5 - 10 minutes' },
  { icon: 'bi-capsule', place: 'Pharmacy', detail: 'Within walking distance' },
];

export default function FindUs() {
  return (
    <section className="find-us" id="findus">
      <div className="container">
        <SectionHeading title="Reach Us" />
        <div className="find-us-grid">
          <div className="address-card">
            <h3>Our Address</h3>
            <address>
              426/1 & 426/2 Dum Dum Road,
              <br />
              Melabagan Estate, Bagjolla, <br />
              Dum Dum, Kolkata - 700 074
              <br />
              West Bengal, India
            </address>
            <p>
              <i className="bi bi-telephone-fill"></i> <a href={`tel:${siteConfig.phoneMain}`}>{siteConfig.phoneMain}</a> /{' '}
              <a href={`tel:${siteConfig.phoneAlt}`}>{siteConfig.phoneAlt}</a>
            </p>
            <p>
              <i className="bi bi-envelope-fill"></i> <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </p>
            <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-red">
              <i className="bi bi-geo-alt-fill"></i> <span>Get Direction</span>
            </a>
          </div>
          <iframe
            className="map"
            src={MAP_EMBED_URL}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Melabagan Banquets Location Map"
          ></iframe>
        </div>

        <h3 className="nearby-title">Local Area Information</h3>
        <ul className="nearby">
          {NEARBY.map(({ icon, place, detail }) => (
            <li key={place}>
              <i className={`bi ${icon}`}></i>
              <span>
                <strong>{place}</strong>
                <span>{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
