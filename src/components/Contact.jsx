import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config';
import { useUi } from '../context/uiContext';
import { events } from '../data/events';
import { AlponaMedallion } from './common/Alpona';
import SectionHeading from './common/SectionHeading';

const CALENDLY_EMBED_PARAMS =
  'embed_domain=melabaganbanquets.com&embed_type=Inline&hide_landing_page_details=1&hide_gdpr_banner=1';

/** Today's date in the visitor's own time zone, as YYYY-MM-DD. */
function getToday() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function QuickCard({ href, icon, title, text, isExternal = false }) {
  return (
    <a href={href} className="quick-card" {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}>
      <i className={`bi ${icon}`}></i>
      <span>
        <strong>{title}</strong>
        <span>{text}</span>
      </span>
    </a>
  );
}

function EnquiryForm() {
  const { eventType, setEventType } = useUi();

  return (
    <>
      <form action={siteConfig.formspreeUrl} method="POST" className="enquiry-form">
        <label>
          <span>Name (required)</span>
          <input type="text" name="name" autoComplete="name" placeholder="Your first and last name" required />
        </label>
        <label>
          <span>Phone number (required)</span>
          <input type="tel" name="phone" autoComplete="tel" placeholder="+91" required />
        </label>
        <label className="is-wide">
          <span>Email (required)</span>
          <input type="email" name="email" autoComplete="email" placeholder="your@email.com" required />
        </label>
        <label className="is-wide">
          <span>Event</span>
          <select name="event_type" value={eventType} onChange={(e) => setEventType(e.target.value)}>
            <option value="">Choose an event (optional)</option>
            {events.map(({ id, title }) => (
              <option key={id} value={title}>
                {title}
              </option>
            ))}
            <option value="Other">Other</option>
          </select>
        </label>
        <label>
          <span>Preferred date</span>
          <input type="date" name="event_date" min={getToday()} />
        </label>
        <label>
          <span>Number of guests</span>
          <input type="number" name="guests" min="1" inputMode="numeric" placeholder="Approximate" />
        </label>
        <label className="is-wide">
          <span>Your message</span>
          <textarea name="message" rows="4" placeholder="What's on your mind?"></textarea>
        </label>
        <button type="submit" className="btn btn-red is-wide">
          <i className="bi bi-send"></i> <span>Submit</span>
        </button>
      </form>
      <p className="form-disclaimer">
        By Clicking on the Submit button, you are agreeing to sharing your name, phone and email with {siteConfig.title}
        . Read More on our privacy and data protection policies{' '}
        {/* In a new tab, so that a half-filled form is not lost */}
        <Link to="/privacy" target="_blank">
          here
        </Link>
        .
      </p>
    </>
  );
}

export default function Contact() {
  const { contactTab, setContactTab, setEventType } = useUi();

  // Start on an empty enquiry form again the next time the section is shown
  useEffect(
    () => () => {
      setContactTab('form');
      setEventType('');
    },
    [setContactTab, setEventType],
  );

  return (
    <section className="contact" id="contact">
      <AlponaMedallion className="contact-alpona" />
      <div className="container">
        <SectionHeading title="Let's plan your celebration" subtitle="We're here to help you" />
        <div className="contact-grid">
          <div className="contact-quick">
            <h3>Connect Instantly</h3>
            <p>
              Have questions or want to discuss your event details? Reach out to us via any of our instant contact
              channels below:
            </p>
            <QuickCard
              href={`tel:${siteConfig.phoneMain}`}
              icon="bi-telephone-fill"
              title="Call Main Line"
              text={siteConfig.phoneMain}
            />
            <QuickCard
              href={`tel:${siteConfig.phoneAlt}`}
              icon="bi-telephone"
              title="Call Alternate Line"
              text={siteConfig.phoneAlt}
            />
            <QuickCard
              href={siteConfig.whatsappUrl}
              icon="bi-whatsapp"
              title="WhatsApp Chat"
              text="Message our team instantly"
              isExternal
            />
            <QuickCard
              href={`mailto:${siteConfig.email}`}
              icon="bi-envelope-fill"
              title="Email Inquiry"
              text={siteConfig.email}
            />
          </div>

          <div className="contact-card">
            <div className="tabs">
              <button type="button" aria-pressed={contactTab === 'form'} onClick={() => setContactTab('form')}>
                <i className="bi bi-envelope"></i> <span>Send Enquiry</span>
              </button>
              <button type="button" aria-pressed={contactTab === 'visit'} onClick={() => setContactTab('visit')}>
                <i className="bi bi-calendar-event"></i> <span>Book Site Tour</span>
              </button>
            </div>
            {contactTab === 'form' ? (
              <EnquiryForm />
            ) : (
              <iframe
                src={`${siteConfig.calendlyUrl}?${CALENDLY_EMBED_PARAMS}`}
                title="Schedule site visit"
                className="calendly-frame"
              ></iframe>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
