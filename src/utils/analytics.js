import { siteConfig } from '../config';

const CHOICE_KEY = 'melabagan-cookie-choice'; // 'accepted' | 'declined'
const DISABLE_FLAG = `ga-disable-${siteConfig.googleAnalyticsId}`; // Google's own off switch
let isLoaded = false;

/** The visitor's saved choice about analytics cookies, or null if they have not made one. */
export function getCookieChoice() {
  try {
    return localStorage.getItem(CHOICE_KEY);
  } catch {
    return null;
  }
}

function loadAnalytics() {
  window[DISABLE_FLAG] = false;
  if (isLoaded) return;
  isLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // Google Analytics only reads `arguments` objects, not arrays
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', siteConfig.googleAnalyticsId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${siteConfig.googleAnalyticsId}`;
  document.head.append(script);
}

function stopAnalytics() {
  window[DISABLE_FLAG] = true;

  // The cookies may belong to this host or to a parent domain
  const parts = window.location.hostname.split('.');
  const domains = ['', ...parts.map((_, i) => `; domain=.${parts.slice(i).join('.')}`)];
  document.cookie
    .split('; ')
    .map((cookie) => cookie.split('=')[0])
    .filter((name) => name === '_ga' || name.startsWith('_ga_'))
    .forEach((name) => {
      domains.forEach((domain) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
      });
    });
}

/** Turn Google Analytics on or off. It is on until the visitor declines. */
export function applyCookieChoice(choice = getCookieChoice()) {
  if (choice === 'declined') stopAnalytics();
  else loadAnalytics();
}

export function saveCookieChoice(choice) {
  try {
    localStorage.setItem(CHOICE_KEY, choice);
  } catch {
    // Without storage the choice lasts until the page is reloaded
  }
  applyCookieChoice(choice);
}

// Event for each kind of contact link, by the start of its address
const CONTACT_LINKS = [
  ['tel:', 'call_click'],
  ['mailto:', 'email_click'],
  [siteConfig.whatsappUrl.split('?')[0], 'whatsapp_click'],
  [siteConfig.calendlyUrl, 'booking_click'],
];

/** Send an event by name only. Never add what a visitor typed. */
function trackEvent(name) {
  if (!window[DISABLE_FLAG]) window.gtag?.('event', name);
}

/**
 * Count leads: enquiries sent, site visits booked in the page's calendar, and
 * clicks on call, WhatsApp, email and booking links anywhere on the site.
 */
export function trackLeads() {
  // Listen in the capture phase, as pop-ups stop clicks from bubbling up
  document.addEventListener(
    'click',
    (e) => {
      const href = e.target.closest?.('a[href]')?.getAttribute('href');
      const match = href && CONTACT_LINKS.find(([start]) => href.startsWith(start));
      if (match) trackEvent(match[1]);
    },
    true,
  );

  // The browser only fires this once every required field is filled in
  document.addEventListener(
    'submit',
    (e) => {
      if (e.target.getAttribute('action') === siteConfig.formspreeUrl) trackEvent('generate_lead');
    },
    true,
  );

  // Calendly's embedded calendar reports a finished booking this way
  window.addEventListener('message', (e) => {
    if (e.origin === new URL(siteConfig.calendlyUrl).origin && e.data?.event === 'calendly.event_scheduled') {
      trackEvent('visit_booked');
    }
  });
}
