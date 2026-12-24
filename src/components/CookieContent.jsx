import { useState } from 'react';
import { useUi } from '../context/uiContext';

export default function CookieContent({ closeModal }) {
  const { openModal, cookieChoice, chooseCookies } = useUi();
  const [hasAnalytics, setHasAnalytics] = useState(cookieChoice !== 'declined');

  const save = () => {
    chooseCookies(hasAnalytics ? 'accepted' : 'declined');
    closeModal();
  };

  return (
    <div className="cookie-options">
      <div className="cookie-option">
        <div>
          <h3>Essential</h3>
          <p>Remember your language and your choice on this page. The website needs these to work.</p>
        </div>
        <strong>Always on</strong>
      </div>

      <label className="cookie-option">
        <div>
          <h3>Analytics</h3>
          <p>Google Analytics shows us how visitors find and use the website, and how many contact us, so we can improve it.</p>
        </div>
        <input
          type="checkbox"
          role="switch"
          className="switch"
          aria-label="Analytics cookies"
          checked={hasAnalytics}
          onChange={(e) => setHasAnalytics(e.target.checked)}
        />
      </label>

      <p className="cookie-note">
        The map, videos, Instagram feed, translation and booking calendar come from other companies, which may set their
        own cookies. You can block those in your browser settings.{' '}
        <button type="button" className="link-btn" onClick={() => openModal('privacy')}>
          Read our privacy policy
        </button>
      </p>

      <button type="button" className="btn btn-red" onClick={save}>
        Save Preferences
      </button>
    </div>
  );
}
