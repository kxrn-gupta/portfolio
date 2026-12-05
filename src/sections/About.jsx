import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about" aria-label="About Kxrn Gupta">
      <div className="container">
        <div className="about-editorial-grid">
          {/* Left Marginalia: 3 Verified Grounding Facts */}
          <motion.aside
            className="about-facts"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Key Facts"
          >
            <div className="about-fact-block">
              <span className="about-fact-k">Location</span>
              <span className="about-fact-v">New Delhi, India</span>
            </div>
            <div className="about-fact-block">
              <span className="about-fact-k">Open Source</span>
              <span className="about-fact-v">Rank #6 Tauri Core Plugins</span>
            </div>
            <div className="about-fact-block">
              <span className="about-fact-k">Label &amp; Studio</span>
              <span className="about-fact-v">DuskyMoon Productions</span>
            </div>
          </motion.aside>

          {/* Right Primary Column: Portrait as Drop Cap + Biography */}
          <motion.div
            className="about-narrative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-statement">
              <img
                src="/kxrn-karan-gupta-artist-photo.jpeg"
                alt="Kxrn Gupta (Karan Gupta / Chitresh Gupta) portrait"
                width="1024"
                height="1024"
                loading="lazy"
                decoding="async"
                className="about-dropcap-photo"
              />
              <strong className="about-name-lead">Kxrn Gupta</strong> builds local-first systems, AI agent swarms, and Hindi poetry in New Delhi under{' '}
              <a
                href="https://duskymoon.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="about-inline-link"
              >
                DuskyMoon Productions
              </a>
              .
            </p>

            <p className="about-body-copy">
              From C++ Windows optimization tools accepted into Microsoft&apos;s official{' '}
              <a
                href="https://winstall.app/apps/karan5028ji.WinOptimizerPro"
                target="_blank"
                rel="noopener noreferrer"
                className="about-inline-link"
              >
                winget
              </a>{' '}
              registry and merged contributions inside{' '}
              <a
                href="https://github.com/tauri-apps/plugins-workspace/graphs/contributors"
                target="_blank"
                rel="noopener noreferrer"
                className="about-inline-link"
              >
                Tauri Core Plugins
              </a>{' '}
              to 24-Bit/48kHz sound engineering and published Hindi paperback poetry, every project shares the same discipline: lean execution, honest craft, zero bloat.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
