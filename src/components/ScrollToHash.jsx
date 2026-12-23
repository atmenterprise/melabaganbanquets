import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToElement } from '../utils/scroll';

export default function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    // Small delay to make sure the target section has been rendered
    const timer = setTimeout(() => scrollToElement(hash), 100);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
