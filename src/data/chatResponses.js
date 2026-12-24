import { siteConfig } from '../config';

export const GREETING =
  'Namaste! Welcome to Melabagan Banquets. I am Mela, your virtual AI assistant. How can I assist you with your celebration today?';

export const QUICK_ACTIONS = [
  { text: 'Book a site tour', query: 'I want to book a site tour visit' },
  { text: 'Parking availability?', query: 'Do you have parking and valet services?' },
  { text: 'Capacity of the hall?', query: 'What is the guest capacity and size of the hall?' },
  { text: 'Catering rules?', query: 'Do you provide catering or can I bring my own?' },
];

/**
 * Built-in replies, checked in order: the first rule with a keyword contained in
 * the question wins. `action` optionally runs a page action after `delay` ms.
 * `link` optionally adds a link to another page below the reply.
 */
const RULES = [
  {
    keywords: ['tour', 'visit', 'schedule', 'appointment', 'meet'],
    reply:
      "I would be delighted to help you schedule a site visit! I am scrolling you down to our live scheduler now. Please choose your preferred date and time in the 'Book Site Tour' section on the page.",
    action: { type: 'tour', delay: 1000 },
  },
  {
    keywords: ['parking', 'car', 'vehicle', 'valet'],
    reply:
      'Melabagan Banquets provides ample in-house parking space for both cars and two-wheelers. To make your event completely stress-free, we also provide a complimentary Valet Parking service on the day of your celebration.',
  },
  {
    keywords: ['cater', 'food', 'kitchen', 'menu', 'eat'],
    reply:
      'Yes! We offer premium in-house catering with customizable vegetarian and non-vegetarian menus. If you prefer to bring your own external caterer, that is permitted as well, but additional kitchen utility fees and terms will apply.',
  },
  {
    keywords: ['decor', 'flower', 'design', 'theme'],
    reply:
      'To maintain our high visual standards, we have an exclusive in-house decoration team that handles all the floral and thematic styling. Outside decorators are strictly not permitted at the venue.',
  },
  {
    keywords: ['alcohol', 'drink', 'wine', 'smoke', 'cigarette', 'liquor'],
    reply:
      'No, Melabagan Banquets is a strictly alcohol-free and smoke-free family environment. Alcohol, smoking, and e-cigarettes are prohibited within all indoor and outdoor premises.',
  },
  {
    keywords: ['capacity', 'guest', 'people', 'how many', 'size', 'sq', 'ceil'],
    reply:
      'Our venue is extremely spacious, featuring over 8,000 sq. ft. of grand luxury (air-conditioned hall and lawn) with tall ceilings and premium acoustics. It is designed to comfortably accommodate and wow celebrations of up to 500+ guests.',
  },
  {
    keywords: ['address', 'locate', 'where', 'map', 'direction', 'zudio'],
    reply:
      'We are located at 426/1 & 426/2 Dum Dum Road, Melabagan Estate, Bagjolla, Dum Dum, Kolkata - 700 074, directly opposite the Dum Dum Zudio fashion mall. It is 10 minutes from metro and train stations, and 20-30 minutes from the airport.',
  },
  {
    keywords: ['phone', 'call', 'contact', 'number', 'email', 'reach'],
    reply: `You can reach our management directly via Phone/Text at ${siteConfig.phoneMain} or ${siteConfig.phoneAlt}. You can also email us at ${siteConfig.email}, or use the 'Send Enquiry' form on the page.`,
  },
  {
    keywords: ['temple', 'mandir', 'hindu'],
    reply:
      'Yes, we have a beautiful, serene temple complex located right within the venue premises, which is ideal for performing traditional wedding rituals and ceremonies.',
  },
  {
    keywords: ['wifi', 'internet', 'signal', 'reception'],
    reply:
      'Yes, we provide complimentary high-speed event Wi-Fi for all guests. The venue is also structurally optimized to ensure strong mobile cellular signals across all major telecom networks inside the hall.',
  },
  {
    keywords: ['price', 'cost', 'rent', 'charge'],
    reply: `Our pricing depends on the event date, guest count, and catering options. I am scrolling you to our inquiry form so you can submit your requirements, and our manager will send you a custom quote. You can also call us directly at ${siteConfig.phoneMain}.`,
    action: { type: 'form', delay: 1500 },
  },
  {
    keywords: ['about', 'who', 'owner', 'management', 'developer', 'atm'],
    reply:
      'Melabagan Banquets is a premium luxury event venue located in Dum Dum, Kolkata, managed by our dedicated hosting team and developed by Apps That Matter. We offer a modern, elegant 8,000+ sq. ft. space ideal for weddings, receptions, and corporate functions, in a 100% family-friendly, alcohol-free and smoke-free environment.',
  },
  {
    keywords: ['feature', 'facility', 'amenity', 'offer', 'hall', 'lawn'],
    reply:
      'Melabagan Banquets offers a range of premium amenities: over 8,000 sq. ft. of indoor AC hall & outdoor lawn, high ceilings with premium acoustics, private bridal dressing rooms, an in-house Hindu temple, complimentary high-speed Wi-Fi, secure parking with valet service, in-house catering, and exclusive floral decorations.',
  },
];

const FALLBACK = {
  reply:
    'I am only able to answer questions regarding Melabagan Banquets. Our Frequently Asked Questions page may have your answer. You may also use our Contact section to send an enquiry or book a site tour.',
  link: { to: '/faqs', label: 'Read the FAQs' },
};

export function getChatResponse(query) {
  const question = query.toLowerCase();
  return RULES.find(({ keywords }) => keywords.some((word) => question.includes(word))) ?? FALLBACK;
}
