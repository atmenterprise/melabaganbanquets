import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../config';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useCurrentSection } from '../hooks/useCurrentSection';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { isIntroPending, markIntroSeen } from '../utils/intro';
import SectionLink from './common/SectionLink';
import LogoIntro from './LogoIntro';
import Monogram from './Monogram';

const LANGUAGES = [
  { code: 'en', label: 'English', menuLabel: 'English' },
  { code: 'hi', label: 'हिंदी', menuLabel: 'हिंदी (Hindi)' },
  { code: 'bn', label: 'বাংলা', menuLabel: 'বাংলা (Bengali)' },
];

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

const SLIM_FROM = 24; // Scroll distance at which the bar gets slimmer

function NavDropdown({ label, isOpen, onToggle, isCurrent = false, className = '', children }) {
  return (
    <li className={`dropdown ${className} ${isOpen ? 'is-open' : ''} ${isCurrent ? 'is-current' : ''}`}>
      <button type="button" onClick={onToggle} aria-expanded={isOpen}>
        {label} <i className="bi bi-chevron-down"></i>
      </button>
      <ul className="dropdown-menu">{children}</ul>
    </li>
  );
}

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'gallery' | 'language' | null
  const [language, setLanguage] = useState('en');
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > SLIM_FROM);
  const [isIntroPlaying, setIsIntroPlaying] = useState(isIntroPending);
  const [isIntroCovering, setIsIntroCovering] = useState(isIntroPending); // Until the page starts to show
  const [hadIntro] = useState(isIntroPending);
  const [logoReplays, setLogoReplays] = useState(0);
  const { pathname } = useLocation();
  const section = useCurrentSection();
  const isGalleryPage = pathname === '/photogallery' || pathname === '/videogallery';

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, []);

  const replayLogo = useCallback(() => setLogoReplays((count) => count + 1), []);

  const handleIntroReveal = useCallback(() => {
    setIsIntroCovering(false);
    replayLogo();
  }, [replayLogo]);

  const handleIntroDone = useCallback(() => {
    markIntroSeen();
    setIsIntroPlaying(false);
  }, []);

  useBodyScrollLock(isMenuOpen);
  useEscapeKey(closeMenu);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SLIM_FROM);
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

  const handleLanguageChange = (code) => {
    setLanguage(code);
    closeMenu();
    applyTranslateLanguage(code);
  };

  const linkTo = (hash, label) => (
    <li className={section === hash.slice(1) ? 'is-current' : ''}>
      <SectionLink hash={hash} onNavigate={closeMenu}>
        {label}
      </SectionLink>
    </li>
  );

  const classes = [
    'navbar',
    isScrolled ? 'is-slim' : '',
    isMenuOpen ? 'is-open' : '',
    isIntroCovering ? 'is-intro' : '',
  ];

  return (
    <nav className={classes.join(' ')} aria-label="Main">
      <div className="container navbar-inner">
        <Link
          className="navbar-brand notranslate"
          to="/"
          onClick={closeMenu}
          onMouseEnter={replayLogo}
          onFocus={replayLogo}
          aria-label="Melabagan Banquets home"
        >
          <span className="navbar-mark">
            {/* After the opening, the logo is drawn as the page starts to show */}
            <Monogram key={logoReplays} isAnimated={!hadIntro || logoReplays > 0} />
          </span>
          <span className="navbar-name" aria-hidden="true">
            <span>Melabagan</span> <span>Banquets</span>
          </span>
        </Link>

        <button
          type="button"
          className="icon-btn navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="main-menu"
          aria-label="Toggle navigation"
        >
          <i className={`bi ${isMenuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
        </button>

        <div className="navbar-panel" id="main-menu">
          <ul className="navbar-menu">
            <li className="menu-only">
              <SectionLink hash="#page-top" to="/" onNavigate={closeMenu}>
                Home
              </SectionLink>
            </li>
            {linkTo('#events', 'Events')}
            {linkTo('#about', 'Venue')}
            {linkTo('#features', 'Features')}
            <NavDropdown
              label={<span>Gallery</span>}
              isOpen={openDropdown === 'gallery'}
              onToggle={() => toggleDropdown('gallery')}
              isCurrent={isGalleryPage || section === 'gallery'}
            >
              <li>
                <Link to="/photogallery" onClick={closeMenu}>
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/videogallery" onClick={closeMenu}>
                  Video Gallery
                </Link>
              </li>
            </NavDropdown>
            {linkTo('#testimonial', 'Reviews')}
            {linkTo('#findus', 'Location')}
            <NavDropdown
              label={
                <>
                  <i className="bi bi-globe"></i> <span>{LANGUAGES.find(({ code }) => code === language).label}</span>
                </>
              }
              isOpen={openDropdown === 'language'}
              onToggle={() => toggleDropdown('language')}
              className="navbar-language notranslate"
            >
              {LANGUAGES.map(({ code, menuLabel }) => (
                <li key={code}>
                  <button
                    type="button"
                    onClick={() => handleLanguageChange(code)}
                    aria-current={code === language ? 'true' : undefined}
                  >
                    {menuLabel}
                  </button>
                </li>
              ))}
            </NavDropdown>
            <li className="navbar-cta">
              <SectionLink hash="#contact" className="btn btn-red" onNavigate={closeMenu}>
                Plan Your Event
              </SectionLink>
            </li>
            <li className="menu-only navbar-contact">
              <a href={`tel:${siteConfig.phoneMain}`} className="btn btn-outline">
                <i className="bi bi-telephone-fill"></i> <span>Call</span>
              </a>
              <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <i className="bi bi-whatsapp"></i> <span>WhatsApp</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      {isIntroPlaying && <LogoIntro onReveal={handleIntroReveal} onDone={handleIntroDone} />}
    </nav>
  );
}
