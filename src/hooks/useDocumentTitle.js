import { useEffect } from 'react';
import { siteConfig } from '../config';

/** Name the browser tab after the page, and restore the site's own title afterwards. */
export function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = `${title} | ${siteConfig.title}`;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
