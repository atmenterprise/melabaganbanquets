import InfoPage from '../components/InfoPage';
import { siteConfig } from '../config';

const NAME = siteConfig.title.toUpperCase();

const SECTIONS = [
  {
    id: 'terms',
    title: 'General Information',
    content: (
      <p>
        {NAME} provides facilities for events such as weddings, receptions, birthdays, corporate gatherings, business
        meetings, and other social or formal events. By accessing or using our services, you acknowledge and agree to the
        terms outlined below.
      </p>
    ),
  },
  {
    id: 'booking',
    title: 'Booking and Availability',
    content: (
      <p>
        All bookings are subject to availability and are confirmed only after receipt of a signed agreement and
        applicable advance payment. The management reserves the right to prioritize bookings or deny services in case of
        any discrepancy, unforeseen circumstances, or non-compliance with the terms and conditions.
      </p>
    ),
  },
  {
    id: 'pricing',
    title: 'Pricing and Payment',
    content: (
      <p>
        Prices for our services and facilities may vary based on requirements, seasonality, and other factors. Any
        changes to pricing or taxes are at the discretion of {NAME}. Payments once made are non-refundable, except in
        cases explicitly agreed upon in writing by the management.
      </p>
    ),
  },
  {
    id: 'event-responsibility',
    title: 'Event Responsibility',
    content: (
      <p>
        Clients are solely responsible for the planning, organization, and execution of their events within the
        premises. {NAME} shall not be held liable for any personal injury, property damage, theft, or loss of items
        during the event. Clients must ensure all activities comply with Indian laws, including noise and public safety
        regulations.
      </p>
    ),
  },
  {
    id: 'force-majeure',
    title: 'Force Majeure',
    content: (
      <p>
        {NAME} shall not be liable for any cancellation, delay, or disruption caused by events beyond our control, such
        as natural disasters, strikes, governmental restrictions, or other force majeure circumstances.
      </p>
    ),
  },
  {
    id: 'third-party-services',
    title: 'Third-Party Services',
    content: (
      <p>
        We may recommend or facilitate third-party services (e.g., caterers, decorators, photographers). However, {NAME}{' '}
        does not take responsibility for the quality, reliability, or disputes arising from such services. Clients are
        encouraged to coordinate directly with third-party providers.
      </p>
    ),
  },
  {
    id: 'property-damage',
    title: 'Property Damage',
    content: (
      <p>
        Clients are expected to maintain the premises in its original condition. Any damage caused to the property during
        the event will result in additional charges, determined by the management.
      </p>
    ),
  },
  {
    id: 'copyright',
    title: 'Copyright for Images and Videos',
    content: (
      <>
        <p>
          All images and videos featured on this website are protected by copyright law. They are the exclusive property
          of {NAME} or have been used with appropriate licenses from third-party sources.
        </p>
        <ul>
          <li>
            <strong>Ownership:</strong> Any original media created by {NAME} remains the intellectual property of the
            company.
          </li>
          <li>
            <strong>Third-party media:</strong> Media from third parties is used under applicable licensing agreements and
            may not be copied, reproduced, or redistributed without the copyright holder’s consent.
          </li>
        </ul>
        <p>
          Unauthorized copying, redistribution, or reproduction of these images and videos in any form without prior
          written consent from {NAME} is strictly prohibited.
        </p>
        <p>
          If you believe any content on this website infringes copyright or requires additional attribution, please
          contact us at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Changes and Modifications',
    content: (
      <>
        <p>
          The management reserves the right to amend the terms, conditions, and policies at any time without prior
          notice. Users and customers are advised to regularly review this disclaimer and the terms of service on our
          website.
        </p>
        <p>
          By proceeding with a booking or using our services, you agree to comply with the above terms and any additional
          conditions provided at the time of booking. For further details, please contact our management team.
        </p>
      </>
    ),
  },
  {
    id: 'questions',
    title: 'Contact Us',
    content: (
      <p>
        For queries or concerns, please reach out to us via email (
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>) or via phone (
        <a href={`tel:${siteConfig.phoneMain}`}>{siteConfig.phoneMain}</a>).
      </p>
    ),
  },
];

export default function Disclaimer() {
  return <InfoPage title="Disclaimer" subtitle="Last updated: December 24, 2026" sections={SECTIONS} />;
}
