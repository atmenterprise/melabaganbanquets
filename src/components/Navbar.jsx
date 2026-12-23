import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import SectionLink from './common/SectionLink';

const LANGUAGES = [
  { code: 'en', label: 'English', menuLabel: 'English' },
  { code: 'hi', label: 'हिंदी', menuLabel: 'हिंदी (Hindi)' },
  { code: 'bn', label: 'বাংলা', menuLabel: 'বাংলা (Bengali)' },
];

const AFFIX_SCROLL_OFFSET = 50;

/** Read the language Google Translate stored in its cookie, e.g. "/en/hi". */
function getTranslateLanguage() {
  const cookie = document.cookie.match(/(?:^|; )googtrans=([^;]*)/);
  const code = cookie?.[1].split('/').pop();
  return LANGUAGES.some((lang) => lang.code === code) ? code : 'en';
}

/** Switch language through the hidden Google Translate widget (see index.html). */
function applyTranslateLanguage(code) {
  const select = document.querySelector('.goog-te-combo');
  if (select) {
    select.value = code;
    select.dispatchEvent(new Event('change'));
  }
}

function NavDropdown({ label, isOpen, onToggle, className = '', toggleClassName = '', menuClassName = '', children }) {
  return (
    <li className={`dropdown ${className} ${isOpen ? 'open' : ''}`}>
      <a
        href="#"
        className={`dropdown-toggle ${toggleClassName}`}
        onClick={(e) => {
          e.preventDefault();
          onToggle();
        }}
        role="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {label} <span className="caret"></span>
      </a>
      <ul className={`dropdown-menu ${menuClassName}`}>{children}</ul>
    </li>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAffixed, setIsAffixed] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'experience' | 'language' | null
  const [language, setLanguage] = useState('en');
  const isHome = useLocation().pathname === '/';

  useBodyScrollLock(isMenuOpen);

  // Switch to the solid navbar once the page has been scrolled
  useEffect(() => {
    const handleScroll = () => setIsAffixed(window.scrollY > AFFIX_SCROLL_OFFSET);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking anywhere else
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (!e.target.closest('.dropdown')) setOpenDropdown(null);
    };
    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  // Pick up a previously chosen language once Google Translate has had time to load
  useEffect(() => {
    const timer = setTimeout(() => setLanguage(getTranslateLanguage()), 1000);
    return () => clearTimeout(timer);
  }, []);

  const toggleDropdown = (name) => setOpenDropdown((current) => (current === name ? null : name));

  const closeMenu = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  const handleLanguageChange = (code) => {
    setLanguage(code);
    setOpenDropdown(null);
    applyTranslateLanguage(code);
  };

  const navClass = [
    'navbar navbar-default navbar-fixed-top',
    isHome ? 'navbar-home' : 'navbar-subpage',
    isAffixed && 'affix',
    isMenuOpen && 'menu-open',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav id="mainNav" className={navClass}>
      <div className="container">
        <div className="navbar-header">
          <Link className="navbar-brand page-scroll" to="/" onClick={closeMenu}>
            <span className="nav-brand-text">Melabagan Banquets</span>
          </Link>

          <button
            type="button"
            className={`navbar-toggle ${isMenuOpen ? '' : 'collapsed'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="main-navbar-collapse"
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>
        </div>

        <div className={`collapse navbar-collapse ${isMenuOpen ? 'in' : ''}`} id="main-navbar-collapse">
          <ul className="nav navbar-nav navbar-right">
            <li className="nav-home-item">
              <SectionLink hash="#page-top" to="/" className="page-scroll" onNavigate={closeMenu}>
                Home
              </SectionLink>
            </li>
            <li>
              <SectionLink hash="#about" className="page-scroll" onNavigate={closeMenu}>
                About Us
              </SectionLink>
            </li>
            <li>
              <SectionLink hash="#features" className="page-scroll" onNavigate={closeMenu}>
                Features
              </SectionLink>
            </li>
            <NavDropdown
              label="Experience"
              isOpen={openDropdown === 'experience'}
              onToggle={() => toggleDropdown('experience')}
              toggleClassName="page-scroll"
            >
              <li>
                <Link to="/photogallery" className="page-scroll dropdown-text" onClick={closeMenu}>
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/videogallery" className="page-scroll dropdown-text" onClick={closeMenu}>
                  Video Gallery
                </Link>
              </li>
              <li>
                <SectionLink hash="#testimonial" className="page-scroll dropdown-text" onNavigate={closeMenu}>
                  Guest Reviews
                </SectionLink>
              </li>
            </NavDropdown>
            <li>
              <SectionLink hash="#findus" className="page-scroll" onNavigate={closeMenu}>
                Location
              </SectionLink>
            </li>
            <NavDropdown
              label={
                <>
                  <i className="bi bi-globe nav-lang-icon"></i>{' '}
                  <span className="lang-text-label">{LANGUAGES.find(({ code }) => code === language).label}</span>
                </>
              }
              isOpen={openDropdown === 'language'}
              onToggle={() => toggleDropdown('language')}
              className="lang-dropdown"
              toggleClassName="lang-dropdown-toggle"
              menuClassName="lang-menu"
            >
              {LANGUAGES.map(({ code, menuLabel }) => (
                <li key={code}>
                  <a
                    href="#"
                    className="dropdown-text"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLanguageChange(code);
                    }}
                  >
                    {menuLabel}
                  </a>
                </li>
              ))}
            </NavDropdown>
            <li className="nav-cta-item">
              <SectionLink hash="#contact" className="btn nav-cta-btn" onNavigate={closeMenu}>
                Plan Your Event
              </SectionLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
