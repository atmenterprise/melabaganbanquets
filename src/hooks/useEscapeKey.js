import { useEffect } from 'react';

/** Call `onEscape` when Escape is pressed while the component is mounted. */
export function useEscapeKey(onEscape) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onEscape();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onEscape]);
}
