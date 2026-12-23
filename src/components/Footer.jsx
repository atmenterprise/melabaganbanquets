import { Link } from 'react-router-dom';
import { siteConfig } from '../config';
import { useUi } from '../context/uiContext';
import SectionLink from './common/SectionLink';

export default function Footer() {
  const { openModal } = useUi();

  return (
    <footer className="footer-premium">
      <div className="container">
        <div className="footer-top-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-col brand-col">
            <h3 className="footer-brand-title">{siteConfig.title.toUpperCase()}</h3>
            <p className="footer-tagline">Where luxury meets celebration</p>
            <p className="footer-address">
              426/1 & 426/2 Dum Dum Road,
              <br />
              Melabagan Estate, Bagjolla,
              <br />
              Dum Dum, Kolkata - 700 074
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links">
              <li>
                <SectionLink hash="#page-top" to="/">
                  Home
                </SectionLink>
              </li>
              <li>
                <SectionLink hash="#about">About Us</SectionLink>
              </li>
              <li>
                <Link to="/photogallery">Photo Gallery</Link>
              </li>
              <li>
                <Link to="/videogallery">Video Gallery</Link>
              </li>
              <li>
                <SectionLink hash="#features">Features</SectionLink>
              </li>
              <li>
                <SectionLink hash="#findus">Location</SectionLink>
              </li>
              <li>
                <SectionLink hash="#contact">Contact Us</SectionLink>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Support */}
          <div className="footer-col">
            <h4 className="footer-col-title">Info & Policies</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    openModal('disclaimer');
                  }}
                >
                  Disclaimer
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    openModal('privacy');
                  }}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    openModal('faq');
                  }}
                >
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" id="open_preferences_center">
                  Cookie Preferences
                </a>
              </li>
              <li>
                <SectionLink hash="#contact">Submit Feedback</SectionLink>
              </li>
              <li>
                <SectionLink hash="#contact">Complaints & Escalation</SectionLink>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="footer-col contact-col">
            <h4 className="footer-col-title">Get In Touch</h4>
            <p className="footer-contact-item">
              <i className="bi bi-telephone-fill"></i>
              <a href={`tel:${siteConfig.phoneMain}`}>{siteConfig.phoneMain}</a>
            </p>
            <p className="footer-contact-item">
              <i className="bi bi-telephone-fill"></i>
              <a href={`tel:${siteConfig.phoneAlt}`}>{siteConfig.phoneAlt}</a>
            </p>
            <p className="footer-contact-item">
              <i className="bi bi-envelope-fill"></i>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </p>
            <p className="footer-contact-item">
              <i className="bi bi-calendar-check-fill"></i>
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book Site Tour
              </a>
            </p>

            <div className="footer-social-icons">
              <a
                href={siteConfig.facebookUrl}
                className="social-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <i className="bi bi-facebook"></i>
              </a>
              <a
                href={siteConfig.instagramUrl}
                className="social-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <i className="bi bi-instagram"></i>
              </a>
              <a
                href={siteConfig.whatsappUrl}
                className="social-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Whatsapp"
              >
                <i className="bi bi-whatsapp"></i>
              </a>
              <a
                href={siteConfig.mapsUrl}
                className="social-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Location"
              >
                <i className="bi bi-geo-alt-fill"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            &copy; {new Date().getFullYear()} {siteConfig.title.toUpperCase()}. ALL RIGHTS RESERVED.
          </div>
          <div className="footer-developer">
            DESIGNED BY{' '}
            <a href={siteConfig.developerUrl} target="_blank" rel="noopener noreferrer">
              {siteConfig.developerName.toUpperCase()}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
