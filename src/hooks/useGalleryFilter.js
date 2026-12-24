import { useSearchParams } from 'react-router-dom';
import { scrollToElement } from '../utils/scroll';

/**
 * The chosen item of `filters` and a function to choose another by id. It is
 * kept in the address (?event=weddings), so a filtered gallery can be shared.
 * The first filter shows everything and has the id null.
 */
export function useGalleryFilter(filters, sectionHash) {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = filters.find(({ id }) => id === searchParams.get('event')) ?? filters[0];

  const selectFilter = (id) => {
    setSearchParams(id ? { event: id } : {}, { replace: true, preventScrollReset: true });
    scrollToElement(sectionHash);
  };

  return [filter, selectFilter];
}
