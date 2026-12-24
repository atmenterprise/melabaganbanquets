import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/** Id of the home page section in the middle of the screen, or null. */
export function useCurrentSection() {
  const { pathname } = useLocation();
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) setCurrent(target.id);
          else setCurrent((id) => (id === target.id ? null : id));
        });
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      setCurrent(null);
    };
  }, [pathname]);

  return current;
}
