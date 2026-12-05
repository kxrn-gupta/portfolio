import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const ledgerRows = [
  {
    domain: 'Open Source',
    title: 'Tauri Core Plugins',
    detail: 'Rank #6 Worldwide',
    url: 'https://github.com/tauri-apps/plugins-workspace/graphs/contributors',
  },
  {
    domain: 'Systems OS',
    title: 'Microsoft PowerToys',
    detail: 'Merged Contributor',
    url: 'https://github.com/microsoft/PowerToys',
  },
  {
    domain: 'Distribution',
    title: 'Microsoft winget Registry',
    detail: 'Win-Optimizer-Pro',
    url: 'https://winstall.app/apps/karan5028ji.WinOptimizerPro',
  },
  {
    domain: 'AI Credential',
    title: 'Microsoft Copilot Studio',
    detail: 'Signed by Satya Nadella',
    url: 'https://learn.microsoft.com/en-us/users/chitreshgupta-2826/credentials/E33784E386894D86',
  },
  {
    domain: 'Computer Science',
    title: 'Harvard University CS50 AI',
    detail: 'Verified Certificate',
    url: 'https://cs50.harvard.edu/certificates/ab707528-9255-4c2f-afa0-9fe5e7d4e45e',
    groupBreak: true,
  },
  {
    domain: 'Programming',
    title: 'Harvard University CS50P',
    detail: 'Python Architecture',
    url: 'https://cs50.harvard.edu/certificates/27e93e59-72dd-4da4-ba83-b8a487f5efd1',
  },
  {
    domain: 'Local AI Stack',
    title: 'Multi-Agent Systems',
    detail: 'Python, Rust & Ollama',
  },
  {
    domain: 'Desktop Stack',
    title: 'Tauri v2 & SQLite CDC',
    detail: 'C++20, Win32 & React',
  },
  {
    domain: 'Audio DSP',
    title: 'FL Studio 21 Mastering',
    detail: '-14 LUFS · 24-Bit/48kHz',
    groupBreak: true,
  },
  {
    domain: 'Research ID',
    title: 'ORCID Academic Record',
    detail: '0009-0005-5460-2941',
    url: 'https://orcid.org/0009-0005-5460-2941',
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section credentials-ledger" aria-label="Technical Craft and Verified Credentials">
      <div className="container">
        <motion.h2
          className="ledger-headline"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          Built for local silicon
          <br />
          and quiet studio rooms.
        </motion.h2>

        <div className="ledger-layout">
          {/* Left Architectural Photo Anchor */}
          <motion.div
            className="ledger-photo-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/media/brutalism.jpg"
              alt="Monolithic concrete facade reflecting structural clarity in software systems"
              width="1024"
              height="1024"
              loading="lazy"
              decoding="async"
              className="ledger-photo"
            />
          </motion.div>

          {/* Pushed-Right Editorial Ledger */}
          <div className="ledger-table-col">
            <div className="ledger-heading-marker">Credentials</div>
            <div className="ledger-rows" role="list">
              {ledgerRows.map((row) => (
                <div
                  key={row.title}
                  role="listitem"
                  className={`ledger-row ${row.groupBreak ? 'ledger-row--spaced' : ''}`}
                >
                  <span className="ledger-domain">{row.domain}</span>
                  <span className="ledger-title">{row.title}</span>
                  {row.url ? (
                    <a
                      href={row.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ledger-detail ledger-detail--link"
                    >
                      <span>{row.detail}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="ledger-detail">{row.detail}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
