import { useEffect } from 'react';

/** Prevent the page behind an overlay from scrolling while `locked` is true. */
export function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [locked]);
}
