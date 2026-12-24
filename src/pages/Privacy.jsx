import InfoPage from '../components/InfoPage';
import { siteConfig } from '../config';
import { useUi } from '../context/uiContext';

const NAME = siteConfig.title.toUpperCase();

// Companies whose services the website uses
const SERVICES = [
  { name: 'Calendly', use: 'manages site visit bookings.', policy: 'https://calendly.com/legal/privacy-notice' },
  {
    name: 'Formspree.io',
    use: 'delivers what you send through our enquiry form.',
    policy: 'https://formspree.io/legal/privacy-policy',
  },
  {
    name: 'Google Analytics',
    use: 'tracks website traffic and usage patterns.',
    policy: 'https://support.google.com/analytics/answer/7318509?hl=en',
  },
  {
    name: 'Google Maps and Google Translate',
    use: 'show our location, and the website in Hindi or Bengali.',
    policy: 'https://policies.google.com/privacy',
  },
  { name: 'Vimeo', use: 'plays our videos.', policy: 'https://vimeo.com/legal/privacy' },
  { name: 'Tagembed', use: 'shows our Instagram feed.', policy: 'https://tagembed.com/privacy-policy/' },
  {
    name: 'GitHub Pages',
    use: 'hosts the website.',
    policy: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  },
];

function CookiePreferencesButton() {
  const { openModal } = useUi();

  return (
    <button type="button" className="link-btn" onClick={() => openModal('cookies')}>
      Cookie Preferences
    </button>
  );
}

const SECTIONS = [
  {
    id: 'overview',
    title: 'Overview',
    content: (
      <>
        <p>
          {NAME} values your trust and is committed to protecting your privacy. This Privacy Policy outlines how we
          collect, use, disclose, and safeguard your information when you visit our website and use our services. By
          accessing our website, you agree to the terms of this Privacy Policy.
        </p>
        <p>This policy has been in effect since January 01, 2025.</p>
      </>
    ),
  },
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    content: (
      <>
        <p>We collect information from you when you interact with our website or use our services:</p>
        <ul>
          <li>
            <strong>Personal information:</strong> Your name, email address, phone number and message, submitted through
            our enquiry form (Formspree.io) or when you book a site visit (Calendly). Details related to your event, such
            as its type, date and number of guests, if you provide them.
          </li>
          <li>
            <strong>Non-personal information:</strong> Usage data such as IP address, browser type, pages visited, time
            spent on the site, and other analytics data collected via Google Analytics. This includes when a visitor
            sends the enquiry form, books a site visit in the calendar on our website, or clicks a call, WhatsApp, email
            or booking link. We do not send your name, contact details or message to Google Analytics.
          </li>
        </ul>
        <p>
          Mela, the chat assistant, answers from replies built into the website. What you type there stays in your browser
          and is not sent to us.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use-it',
    title: 'How We Use Your Information',
    content: (
      <>
        <p>We use the information collected to:</p>
        <ul>
          <li>Process booking requests and respond to inquiries.</li>
          <li>Provide and improve our services and user experience.</li>
          <li>Track website performance, usage trends, and traffic statistics, and count the enquiries our website brings.</li>
          <li>Communicate updates, offers, and other relevant information (with your consent).</li>
        </ul>
      </>
    ),
  },
  {
    id: 'third-party-services',
    title: 'Third-Party Services',
    content: (
      <>
        <p>Our website uses services from other companies:</p>
        <ul>
          {SERVICES.map(({ name, use, policy }) => (
            <li key={name}>
              <strong>{name}</strong> {use}{' '}
              <a href={policy} target="_blank" rel="noopener noreferrer" aria-label={`${name} privacy policy`}>
                Privacy policy
              </a>
            </li>
          ))}
        </ul>
        <p>
          These services may collect and process data, such as your IP address, as per their privacy policies. We encourage
          users to review them.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Data Protection and Security',
    content: (
      <>
        <p>
          {NAME} employs appropriate technical and organizational measures to protect your personal information from
          unauthorized access, alteration, disclosure, or destruction. Measures include:
        </p>
        <ul>
          <li>SSL encryption for secure transmission of data.</li>
          <li>Restricted access to personal data to authorized personnel only.</li>
          <li>Regular monitoring of systems for vulnerabilities.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Data Sharing and Disclosure',
    content: (
      <>
        <p>
          We do not sell, trade, or rent your personal information to third parties. However, we may share information:
        </p>
        <ul>
          <li>
            With trusted third parties such as caterers, decorators, and technical support teams, to facilitate your
            event.
          </li>
          <li>
            With the service providers listed above, to facilitate the functionality of our website.
          </li>
          <li>
            If required by law or government request, or to protect the rights, property and safety of {NAME} or its
            customers.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    content: (
      <>
        <p>You have the following rights regarding your personal data:</p>
        <ul>
          <li>
            <strong>Access:</strong> Request a copy of the information we hold about you.
          </li>
          <li>
            <strong>Correction:</strong> Request correction of any inaccurate or incomplete data.
          </li>
          <li>
            <strong>Deletion:</strong> Request deletion of your personal data, subject to legal or contractual
            obligations.
          </li>
          <li>
            <strong>Opt-out:</strong> Withdraw consent for marketing communications at any time by contacting us.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and Tracking Technologies',
    content: (
      <>
        <p>
          Our website uses cookies and similar browser storage to enhance user experience and track usage through Google
          Analytics:
        </p>
        <ul>
          <li>
            <strong>Essential:</strong> Remember your language, your cookie choice and whether the opening animation has
            been shown. These are always on.
          </li>
          <li>
            <strong>Analytics:</strong> Google Analytics cookies, which are on unless you decline them.
          </li>
          <li>
            <strong>Third-party content:</strong> The map, videos, Instagram feed, translation and booking calendar come
            from other companies, which may set their own cookies.
          </li>
        </ul>
        <p>
          You can turn analytics cookies on or off at any time in <CookiePreferencesButton />, also found at the bottom of
          every page. If you decline, we stop Google Analytics in your browser and delete its cookies. You can also manage
          or disable all cookies through your browser settings. However, this may impact the functionality of certain
          features on our website.
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to This Privacy Policy',
    content: (
      <p>
        We reserve the right to update this Privacy Policy at any time to reflect changes in our practices or applicable
        regulations. Users are encouraged to review this page periodically for updates.
      </p>
    ),
  },
  {
    id: 'questions',
    title: 'Contact Us',
    content: (
      <p>
        For any questions, concerns, or requests regarding this Privacy Policy or your data, please contact us via email (
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>) or via phone (
        <a href={`tel:${siteConfig.phoneMain}`}>{siteConfig.phoneMain}</a>).
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <InfoPage
      title="Privacy & Data Protection Policy"
      subtitle="Last updated: December 24, 2026"
      sections={SECTIONS}
    />
  );
}
