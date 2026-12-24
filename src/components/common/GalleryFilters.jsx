import { useEffect, useRef } from 'react';

/** Row of filter buttons that stays under the navigation bar. `label` describes it to screen readers. */
export default function GalleryFilters({ label, filters, selectedId, onSelect }) {
  const listRef = useRef(null);

  // On small screens the filters are one row to swipe, so bring the chosen one into view
  useEffect(() => {
    const item = listRef.current.querySelector('[aria-pressed="true"]').parentElement;
    listRef.current.scrollTo({ left: item.offsetLeft - 40, behavior: 'smooth' });
  }, [selectedId]);

  return (
    <div className="gallery-filters">
      <div className="container">
        <ul aria-label={label} ref={listRef}>
          {filters.map(({ id, title, count }) => (
            <li key={title}>
              <button type="button" aria-pressed={id === selectedId} onClick={() => onSelect(id)}>
                <span>{title}</span> <span className="filter-count">{count}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
