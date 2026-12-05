import React, { useEffect, useRef } from 'react';
import { navigate } from '../utils/navigate';
import './StudioBand.css';

const marqueeNames = [
  'Tauri Core #6',
  'Microsoft PowerToys',
  'Win-Optimizer-Pro',
  'SwarmForge Staff Pick',
  'DuskyMoon Studio',
  'Sapne (24-Bit / 48kHz)',
  'Kuch Khas Baatein',
  'Harvard CS50 AI',
];

const StudioBand = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      vid.pause();
    }
    return undefined;
  }, []);

  return (
    <>
      {/* Band of Unequal Panels */}
      <section id="studio-strip" className="studio-strip-section" aria-label="Sound Studio and Creative Frames">
        <div className="container">
          <div className="studio-strip-heading-row">
            <h2 className="studio-strip-heading">Code, sound, and print</h2>
            <a
              href="/music"
              className="studio-strip-link"
              onClick={(e) => {
                e.preventDefault();
                navigate('/music');
              }}
            >
              Open Music Discography →
            </a>
          </div>
        </div>

        <div className="unequal-panels" role="region" aria-label="Featured Studio Media">
          {/* Panel 1 (Largest 5fr): Live Muted Equalizer Console Video */}
          <a
            href="/music"
            className="unequal-panel unequal-panel--1"
            onClick={(e) => {
              e.preventDefault();
              navigate('/music');
            }}
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/media/rta-display-poster.jpg"
              width="854"
              height="480"
              className="panel-media"
              aria-hidden="true"
            >
              <source src="/media/rta-display.webm" type="video/webm" />
            </video>
            <div className="panel-corner-scrim">
              <h3 className="panel-corner-title">
                24-Bit Studio
                <br />
                DSP Mastering
              </h3>
            </div>
          </a>

          {/* Panel 2 (2fr portrait): Kuch Khas Baatein Cover */}
          <a
            href="/books/kuch-khas-baatein"
            className="unequal-panel unequal-panel--2"
            onClick={(e) => {
              e.preventDefault();
              navigate('/books/kuch-khas-baatein');
            }}
            aria-label="Kuch Khas Baatein book"
          >
            <img
              src="/books/kuch-khas-baatein-cover.jpg"
              alt="Kuch Khas Baatein book cover"
              width="312"
              height="500"
              loading="lazy"
              decoding="async"
              className="panel-media"
            />
          </a>

          {/* Panel 3 (3fr wide): Sapne Single Artwork */}
          <a
            href="/projects/sapne"
            className="unequal-panel unequal-panel--3"
            onClick={(e) => {
              e.preventDefault();
              navigate('/projects/sapne');
            }}
            aria-label="Sapne single release"
          >
            <img
              src="/sapne-cover.jpg"
              alt="Sapne single artwork by Kxrn and Ankit under DuskyMoon Productions"
              width="1024"
              height="1024"
              loading="lazy"
              decoding="async"
              className="panel-media"
            />
          </a>

          {/* Panel 4 (2fr): Mixing Console Evening Session */}
          <a
            href="/projects/duskymoon-productions"
            className="unequal-panel unequal-panel--4"
            onClick={(e) => {
              e.preventDefault();
              navigate('/projects/duskymoon-productions');
            }}
            aria-label="DuskyMoon Productions studio"
          >
            <img
              src="/media/dsc-7204-a-sound-engineer-tweaks-the.jpg"
              alt="Mixing board knobs and channel faders illuminated in evening audio session"
              width="1280"
              height="852"
              loading="lazy"
              decoding="async"
              className="panel-media"
            />
          </a>
        </div>

        <div className="container">
          <p className="studio-strip-caption">
            DuskyMoon Productions releases across Spotify and Apple Music alongside native Rust, C++, and Hindi print work.
          </p>
        </div>
      </section>

      {/* Proof Ticker: Names Running Off Both Edges */}
      <section className="proof-ticker-section" aria-label="Verified Milestones Stream">
        <div className="proof-ticker-band">
          <div className="proof-ticker-track">
            {[...marqueeNames, ...marqueeNames].map((label, i) => (
              <span key={`${label}-${i}`} className="proof-ticker-item">
                <span>{label}</span>
                <span className="proof-ticker-dot" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
        <div className="container">
          <p className="proof-ticker-note">
            Publicly verified repositories, open-source contributor rankings, music catalog releases, and ISBN print records.
          </p>
        </div>
      </section>
    </>
  );
};

export default StudioBand;
