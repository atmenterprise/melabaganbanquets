import { createContext, useContext } from 'react';

export const UiContext = createContext(null);

/** Shared UI state: the info modal, the active contact tab, the selected event type and the cookie choice. */
export function useUi() {
  const context = useContext(UiContext);
  if (!context) throw new Error('useUi must be used inside <UiProvider>');
  return context;
}
