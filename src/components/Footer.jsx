import { Link } from 'react-router-dom';
import { siteConfig } from '../config';
import { useUi } from '../context/uiContext';
import { events } from '../data/events';
import { scrollToElement } from '../utils/scroll';
import { AlponaMedallion } from './common/Alpona';
import SectionLink from './common/SectionLink';
import SocialLinks from './common/SocialLinks';
import StringLights from './common/StringLights';
import Logo from './Logo';

export default function Footer() {
  const { openModal, setContactTab, setEventType } = useUi();

  const planEvent = (title) => {
    setEventType(title);
    setContactTab('form');
  };

  return (
    <footer className="footer">
      <StringLights />
      <AlponaMedallion className="footer-alpona" />
      <div className="container">
        <div className="footer-invite">
          <Logo />
          <div>
            <h2>Let's plan your celebration</h2>
            <p>Where luxury meets celebration</p>
            <div className="btn-row">
              <SectionLink hash="#contact" className="btn btn-gold">
                <i className="bi bi-calendar3-event"></i> <span>Plan Your Event</span>
              </SectionLink>
              <a href={`tel:${siteConfig.phoneMain}`} className="btn btn-outline">
                <i className="bi bi-telephone"></i> <span>Call</span>
              </a>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <i className="bi bi-whatsapp"></i> <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <h3>Explore</h3>
            <ul>
              <li>
                <SectionLink hash="#page-top" to="/">
                  Home
                </SectionLink>
              </li>
              <li>
                <SectionLink hash="#about">About Us</SectionLink>
              </li>
              <li>
                <SectionLink hash="#features">Features</SectionLink>
              </li>
              <li>
                <Link to="/photogallery">Photo Gallery</Link>
              </li>
              <li>
                <Link to="/videogallery">Video Gallery</Link>
              </li>
              <li>
                <SectionLink hash="#testimonial">Reviews</SectionLink>
              </li>
              <li>
                <SectionLink hash="#findus">Location</SectionLink>
              </li>
              <li>
                <SectionLink hash="#contact">Contact Us</SectionLink>
              </li>
            </ul>
          </div>

          <div>
            <h3>Events</h3>
            <ul>
              <li>
                <SectionLink hash="#events">All Events</SectionLink>
              </li>
              {events.map(({ id, title }) => (
                <li key={id}>
                  <SectionLink hash="#contact" onNavigate={() => planEvent(title)}>
                    {title}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Info & Policies</h3>
            <ul>
              <li>
                <button type="button" className="link-btn" onClick={() => openModal('disclaimer')}>
                  Disclaimer
                </button>
              </li>
              <li>
                <button type="button" className="link-btn" onClick={() => openModal('privacy')}>
                  Privacy Policy
                </button>
              </li>
              <li>
                <button type="button" className="link-btn" onClick={() => openModal('faq')}>
                  FAQs
                </button>
              </li>
              <li>
                <button type="button" className="link-btn" onClick={() => openModal('cookies')}>
                  Cookie Preferences
                </button>
              </li>
              <li>
                <SectionLink hash="#contact">Submit Feedback</SectionLink>
              </li>
              <li>
                <SectionLink hash="#contact">Complaints & Escalation</SectionLink>
              </li>
            </ul>
          </div>

          <div className="footer-contact">
            <h3>Get In Touch</h3>
            <p className="footer-contact-item">
              <i className="bi bi-geo-alt"></i>
              <span>
                426/1 & 426/2 Dum Dum Road,
                <br />
                Melabagan Estate, Bagjolla,
                <br />
                Dum Dum, Kolkata - 700 074
              </span>
            </p>
            <p className="footer-contact-item">
              <i className="bi bi-telephone"></i>
              <a href={`tel:${siteConfig.phoneMain}`}>{siteConfig.phoneMain}</a>
            </p>
            <p className="footer-contact-item">
              <i className="bi bi-telephone"></i>
              <a href={`tel:${siteConfig.phoneAlt}`}>{siteConfig.phoneAlt}</a>
            </p>
            <p className="footer-contact-item">
              <i className="bi bi-envelope"></i>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </p>
            <p className="footer-contact-item">
              <i className="bi bi-calendar-check"></i>
              <a href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book Site Tour
              </a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <SocialLinks names={['facebook', 'instagram', 'whatsapp', 'maps']} />
          <div>
            &copy; {new Date().getFullYear()} {siteConfig.title}. All rights reserved.
          </div>
          <div>
            Designed by{' '}
            <a href={siteConfig.developerUrl} target="_blank" rel="noopener noreferrer">
              {siteConfig.developerName}
            </a>
          </div>
          <button type="button" className="footer-top" onClick={() => scrollToElement('#page-top')}>
            <span>Back to top</span> <i className="bi bi-arrow-up"></i>
          </button>
        </div>
      </div>
    </footer>
  );
}
