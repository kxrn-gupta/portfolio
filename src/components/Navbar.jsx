import React, { useState, useEffect } from 'react';
import { navigate } from '../utils/navigate';
import './Navbar.css';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Book', href: '/books/kuch-khas-baatein' },
  { name: 'Music', href: '/music' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ overlayHero = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [pathname, setPathname] = useState(window.location.pathname);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    const handleLocationChange = () => setPathname(window.location.pathname);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const isStandalonePage =
    pathname.toLowerCase().includes('/projects') ||
    pathname.toLowerCase().includes('/books') ||
    pathname.toLowerCase().includes('/music') ||
    pathname.toLowerCase().includes('/links');

  const isSolidBar = scrolled || isStandalonePage || !overlayHero;

  const handleNavClick = (link, e) => {
    setMenuOpen(false);
    if (link.href.startsWith('/')) {
      e.preventDefault();
      navigate(link.href);
    } else if (window.location.pathname !== '/') {
      e.preventDefault();
      navigate('/' + link.href);
    } else {
      e.preventDefault();
      window.history.pushState(null, '', link.href);
      const target = document.querySelector(link.href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (window.location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', '/');
    }
  };

  return (
    <header
      role="banner"
      className={`navbar ${isSolidBar ? 'navbar--solid' : 'navbar--overlay'}`}
    >
      {menuOpen && (
        <div
          className="nav-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
      <div className="navbar-inner">
        <a
          href="/"
          onClick={handleLogoClick}
          className={`nav-logo ${!isSolidBar ? 'nav-logo--hidden-on-hero' : ''}`}
        >
          <span>Kxrn Gupta</span>
        </a>

        <nav
          className={`nav-links ${menuOpen ? 'nav-links--open' : ''}`}
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link"
              onClick={(e) => handleNavClick(link, e)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
