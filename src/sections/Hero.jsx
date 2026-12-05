import React, { useEffect, useRef } from 'react';
import { navigate } from '../utils/navigate';
import './Hero.css';

const Hero = () => {
  const monumentRef = useRef(null);

  useEffect(() => {
    const el = monumentRef.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = null;

    const updateScale = () => {
      rafId = null;
      const vh = window.innerHeight || 900;
      const progress = Math.min(1, Math.max(0, window.scrollY / vh));
      const nextScale = 1 - progress * 0.06;
      el.style.transform = `scale(${nextScale.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScale);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="hero"
      className="hero-monument"
      aria-label="Kxrn Gupta — Systems Developer, Hindi Poet, and Music Producer"
    >
      {/* Top 56% Full-Bleed Portrait Frame */}
      <div className="hero-photo-frame">
        <img
          src="/kxrn-karan-gupta-music-producer.jpeg"
          alt="Studio portrait of Kxrn (Karan Gupta), software developer and music producer in New Delhi"
          width="1024"
          height="1024"
          className="hero-portrait-img"
          fetchPriority="high"
        />
      </div>

      {/* Lower Band: Supporting Copy + Action + Monumental Wordmark */}
      <div className="hero-floor container">
        <div className="hero-statement-bar" data-rise style={{ '--i': 0 }}>
          <p className="hero-supporting-line">
            Systems engineer, Hindi poet, and independent music producer in New Delhi.
          </p>
          <a
            href="/projects"
            className="btn btn-primary hero-action-btn"
            onClick={(e) => {
              e.preventDefault();
              navigate('/projects');
            }}
          >
            <span>Explore Projects</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>

        <h1 ref={monumentRef} className="hero-wordmark" data-rise style={{ '--i': 1 }}>
          KXRN
        </h1>
      </div>
    </section>
  );
};

export default Hero;
