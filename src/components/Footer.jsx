import React, { useEffect, useRef } from 'react';
import { navigate } from '../utils/navigate';
import './Footer.css';

const Footer = () => {
  const footerRef = useRef(null);
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const footerEl = footerRef.current;
    const wordmarkEl = wordmarkRef.current;
    if (!footerEl || !wordmarkEl) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = null;

    const updateMonument = () => {
      rafId = null;
      const rect = footerEl.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const visible = Math.min(1, Math.max(0, (vh - rect.top) / vh));
      const scale = 0.94 + visible * 0.06;
      wordmarkEl.style.transform = `translateY(28%) scale(${scale.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateMonument);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateMonument();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNav = (href, e) => {
    e.preventDefault();
    if (href.startsWith('/')) {
      navigate(href);
    } else if (window.location.pathname !== '/') {
      navigate('/' + href);
    } else {
      window.history.pushState(null, '', href);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <footer ref={footerRef} className="footer-monument">
      <div className="container footer-monument-top">
        <div className="footer-invite-col">
          <h2 className="footer-invite-title">
            Open for systems
            <br />
            and sound.
          </h2>
          <a
            href="#contact"
            className="footer-invite-btn"
            onClick={(e) => handleNav('#contact', e)}
          >
            Start a conversation →
          </a>
        </div>

        <nav className="footer-stack-links" aria-label="Footer Navigation">
          <a href="/projects" onClick={(e) => handleNav('/projects', e)}>Projects</a>
          <a href="/books/kuch-khas-baatein" onClick={(e) => handleNav('/books/kuch-khas-baatein', e)}>Book</a>
          <a href="/music" onClick={(e) => handleNav('/music', e)}>Music</a>
          <a href="/links" onClick={(e) => handleNav('/links', e)}>Links Hub</a>
          <a href="https://github.com/kxrn-gupta" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href="https://open.spotify.com/artist/57sDiEfeHnIZX2g7gvPBR2" target="_blank" rel="noopener noreferrer">Spotify ↗</a>
        </nav>
      </div>

      <div className="container footer-legal-row">
        <p className="footer-legal-copy">
          &copy; 2026 Kxrn Gupta (Chitresh Gupta) &bull; DuskyMoon Productions, New Delhi.
        </p>
        <p className="footer-credits">
          Studio &amp; Architecture media:{' '}
          <a href="https://commons.wikimedia.org/w/index.php?curid=200217664" target="_blank" rel="noopener noreferrer">
            PattayaPatrol (CC BY-SA 4.0)
          </a>
          ,{' '}
          <a href="https://www.flickr.com/photos/91873384@N04/53679579345" target="_blank" rel="noopener noreferrer">
            dalecruse (CC BY 2.0)
          </a>
          ,{' '}
          <a href="https://commons.wikimedia.org/wiki/File:RTA_Display.webm" target="_blank" rel="noopener noreferrer">
            Ckwongb (CC0)
          </a>
          .
        </p>
      </div>

      <div ref={wordmarkRef} className="footer-cropped-wordmark" aria-hidden="true">
        KXRN GUPTA
      </div>
    </footer>
  );
};

export default Footer;
