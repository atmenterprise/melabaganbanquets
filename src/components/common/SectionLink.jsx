import { Link, useLocation } from 'react-router-dom';
import { scrollToElement } from '../../utils/scroll';

/**
 * Link to a section of the home page, e.g. hash="#about".
 * Scrolls smoothly when already on the home page, otherwise navigates there
 * and lets ScrollToHash finish the job.
 */
export default function SectionLink({ hash, to = `/${hash}`, onNavigate, children, ...props }) {
  const { pathname } = useLocation();

  const handleClick = (e) => {
    if (pathname === '/') {
      e.preventDefault();
      scrollToElement(hash);
    }
    onNavigate?.();
  };

  return (
    <Link to={to} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
