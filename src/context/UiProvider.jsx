import { useCallback, useMemo, useState } from 'react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { UiContext } from './uiContext';

export default function UiProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null); // 'disclaimer' | 'privacy' | 'faq' | null
  const [contactTab, setContactTab] = useState('form'); // 'form' | 'visit'

  const openModal = useCallback((type) => setActiveModal(type), []);
  const closeModal = useCallback(() => setActiveModal(null), []);

  useBodyScrollLock(activeModal !== null);

  const value = useMemo(
    () => ({ activeModal, openModal, closeModal, contactTab, setContactTab }),
    [activeModal, openModal, closeModal, contactTab],
  );

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}
