import { useUi } from '../context/uiContext';

/** Small notice about analytics cookies, shown until the visitor makes a choice. */
export default function CookieNotice() {
  const { activeModal, openModal, cookieChoice, chooseCookies } = useUi();

  if (cookieChoice || activeModal === 'cookies') return null;

  return (
    <section className="cookie-notice" aria-label="Cookies">
      <p>We use Google Analytics cookies to see how visitors use our website and how many contact us, so we can improve it.</p>
      <div className="btn-row">
        <button type="button" className="btn btn-red" onClick={() => chooseCookies('accepted')}>
          Accept
        </button>
        <button type="button" className="btn btn-outline" onClick={() => chooseCookies('declined')}>
          Decline
        </button>
        <button type="button" className="link-btn" onClick={() => openModal('cookies')}>
          Preferences
        </button>
      </div>
    </section>
  );
}
