import { useCallback, useMemo, useState } from 'react';
import { getCookieChoice, saveCookieChoice } from '../utils/analytics';
import { UiContext } from './uiContext';

export default function UiProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null); // 'disclaimer' | 'privacy' | 'faq' | 'cookies' | null
  const [contactTab, setContactTab] = useState('form'); // 'form' | 'visit'
  const [eventType, setEventType] = useState(''); // Event selected in the enquiry form
  const [cookieChoice, setCookieChoice] = useState(getCookieChoice); // 'accepted' | 'declined' | null

  const openModal = useCallback((type) => setActiveModal(type), []);
  const closeModal = useCallback(() => setActiveModal(null), []);

  const chooseCookies = useCallback((choice) => {
    saveCookieChoice(choice);
    setCookieChoice(choice);
  }, []);

  const value = useMemo(
    () => ({
      activeModal,
      openModal,
      closeModal,
      contactTab,
      setContactTab,
      eventType,
      setEventType,
      cookieChoice,
      chooseCookies,
    }),
    [activeModal, openModal, closeModal, contactTab, eventType, cookieChoice, chooseCookies],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}
