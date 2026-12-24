import { Link } from 'react-router-dom';
import SectionLink from '../components/common/SectionLink';
import InfoPage from '../components/InfoPage';
import { siteConfig } from '../config';

const GROUPS = [
  {
    id: 'general',
    title: 'General Information',
    questions: [
      {
        question: 'What types of events do you host?',
        answer: (
          <p>
            {siteConfig.title} hosts a variety of events like weddings, wedding receptions, birthdays, Annaprashan (baby
            rice eating ceremony), thread ceremonies, anniversaries, corporate events, and many more. If you have any
            unique event requirement, please feel free to <SectionLink hash="#contact">contact us</SectionLink>.
          </p>
        ),
      },
      {
        question: 'What is the seating capacity of the banquet hall?',
        answer: (
          <p>
            Our banquet hall can comfortably accommodate more than 500 guests. Reach out to us with your requirement, and
            we can suggest and arrange the event accordingly.
          </p>
        ),
      },
      {
        question: 'Where is the venue?',
        answer: (
          <p>
            We are on Dum Dum Road, Kolkata, opposite the Dum Dum Zudio fashion mall. The metro and train stations are
            about 10 minutes away, and the airport is 20 to 30 minutes by car. See the{' '}
            <SectionLink hash="#findus">full address and map</SectionLink>.
          </p>
        ),
      },
      {
        question: 'How can I check the availability of the hall?',
        answer: (
          <p>
            Call us at <a href={`tel:${siteConfig.phoneMain}`}>{siteConfig.phoneMain}</a>, email{' '}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>, fill out our{' '}
            <SectionLink hash="#contact">enquiry form</SectionLink>, or visit us at the{' '}
            <SectionLink hash="#findus">banquet hall</SectionLink>.
          </p>
        ),
      },
    ],
  },
  {
    id: 'booking-payments',
    title: 'Booking and Payments',
    questions: [
      {
        question: 'How far in advance should I book the hall?',
        answer: (
          <p>
            We recommend booking at least 6 to 12 months in advance to secure your preferred date, especially during peak
            seasons.
          </p>
        ),
      },
      {
        question: 'What is the booking process?',
        answer: (
          <>
            <p>
              We understand each customer will have their own priorities and requirements. In general, the process is as
              follows:
            </p>
            <ol>
              <li>Plan your event date and do a site visit.</li>
              <li>Call or visit us to enquire about the availability and book the venue.</li>
              <li>Sign the contractual agreement with us.</li>
              <li>Pay the booking amount.</li>
            </ol>
            <p>
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <i className="bi bi-calendar-event"></i> <span>Book a Site Visit</span>
              </a>
            </p>
          </>
        ),
      },
      {
        question: 'How much does it cost?',
        answer: (
          <p>
            Our pricing depends on the event date, guest count and catering options.{' '}
            <SectionLink hash="#contact">Send us your requirements</SectionLink> for a custom quote.
          </p>
        ),
      },
      {
        question: 'What is your cancellation policy?',
        answer: (
          <p>
            Our cancellation policy varies based on the event date. Please refer to your contract for specific details, or{' '}
            <SectionLink hash="#contact">contact us</SectionLink> for clarification. Our{' '}
            <Link to="/disclaimer#pricing">disclaimer</Link> also covers payments and refunds.
          </p>
        ),
      },
      {
        question: 'What forms of payment do you accept?',
        answer: <p>We accept credit cards, bank transfers, UPI, etc.</p>,
      },
    ],
  },
  {
    id: 'amenities',
    title: 'Amenities and Services',
    questions: [
      {
        question: 'What amenities are included in the rental?',
        answer: (
          <p>
            We provide a lot of facilities. Please check out our{' '}
            <SectionLink hash="#features">features section</SectionLink> for the full list.
          </p>
        ),
      },
      {
        question: 'Is the hall air-conditioned, and is there outdoor space?',
        answer: <p>Yes, the hall is fully air-conditioned, and there is an open lawn right beside it.</p>,
      },
      {
        question: 'Are there rooms for the bride and groom?',
        answer: <p>Yes, we have separate, private, air-conditioned rooms for the bride and the groom.</p>,
      },
      {
        question: 'Is there a temple at the venue?',
        answer: <p>Yes, there is a Hindu temple within the premises.</p>,
      },
      {
        question: 'Do you provide decorations?',
        answer: (
          <p>
            Yes, our in-house decorator will cater to all your needs and requirements. Please remember, we do not allow
            third-party decorators.
          </p>
        ),
      },
      {
        question: 'Do you provide catering services?',
        answer: (
          <p>
            Yes, we offer in-house catering with customizable menus. Alternatively, you may bring your own caterer, but
            additional fees may apply.
          </p>
        ),
      },
      {
        question: 'Is parking available?',
        answer: (
          <p>
            Yes, we have car and two-wheeler parking space available for guests. We will provide a valet on the day of
            the event to ensure that the parking is properly carried out.
          </p>
        ),
      },
      {
        question: `How does ${siteConfig.title} ensure that the building is in pristine condition before the event?`,
        answer: (
          <>
            <p>
              Hosting an event is a big task and requires a lot of time and effort. We love hosting our guests, and our
              team will ensure that the event is a success. Our in-house cleaning and service staff will ensure the venue
              is cleaned and is in pristine condition before the event.
            </p>
            <p>
              However, we also encourage our guests to keep our premises clean and not create unnecessary trouble that
              may affect the event and its guests. The event security deposit will also have an impact in case of
              unnecessary damages to properties.
            </p>
          </>
        ),
      },
      {
        question: 'Can we have our own songs playlist?',
        answer: (
          <p>
            Yes, absolutely. We have in-house speakers available. Please bring your songs on a pen drive and share it with
            us. Alternatively, we also have some songs in the English, Hindi and Classical genres.
          </p>
        ),
      },
    ],
  },
  {
    id: 'venue-rules',
    title: 'Access and Venue Rules',
    questions: [
      {
        question: 'Is the venue wheelchair accessible?',
        answer: <p>Yes, our venue is both elderly and wheelchair friendly.</p>,
      },
      {
        question: 'Is alcohol allowed?',
        answer: (
          <p>
            No. We are an <strong>alcohol-free</strong> venue, and alcohol is strictly prohibited within the premises.
          </p>
        ),
      },
      {
        question: 'Is smoking allowed?',
        answer: <p>No. Smoking cigarettes and e-cigarettes is strictly not allowed.</p>,
      },
      {
        question: 'Is Wi-Fi available for guests?',
        answer: (
          <p>
            Yes, complimentary Wi-Fi is available to a limited number of selected guests throughout the venue. The venue
            also has a strong cellular network connection, so 4G/5G data is easily available.
          </p>
        ),
      },
    ],
  },
];

const SECTIONS = GROUPS.map(({ id, title, questions }) => ({
  id,
  title,
  content: questions.map(({ question, answer }) => (
    <details className="faq-item" key={question}>
      <summary>
        <h3>{question}</h3>
        <i className="bi bi-chevron-down" aria-hidden="true"></i>
      </summary>
      <div className="faq-answer">{answer}</div>
    </details>
  )),
}));

export default function Faqs() {
  return (
    <InfoPage
      title="Frequently Asked Questions"
      subtitle="Booking, facilities and venue rules, answered"
      sections={SECTIONS}
    />
  );
}
