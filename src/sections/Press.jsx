import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { pressData } from '../data/pressData';
import './Press.css';

const Press = () => {
  const [selected, setSelected] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected]);

  const displayedItems = showAll ? pressData : pressData.slice(0, 4);

  return (
    <section id="press" className="section press" aria-label="Press and Editorial Features">
      <div className="container">
        <div className="press-top-row">
          <h2 className="press-heading">Press &amp; Articles</h2>
          {pressData.length > 4 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn btn-secondary"
              aria-expanded={showAll}
            >
              {showAll ? 'Show Fewer' : `All Publications (${pressData.length})`}
            </button>
          )}
        </div>

        <div className="press-archive-list">
          {displayedItems.map((item, idx) => (
            <motion.article
              key={item.id}
              className="press-archive-row"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelected(item)}
            >
              <div className="press-archive-source">
                <h3 className="press-source-name">{item.source}</h3>
                <span className="press-source-type">{item.badge}</span>
              </div>

              <div className="press-archive-content">
                <p className="press-archive-title">{item.title}</p>
                <p className="press-archive-desc">{item.description}</p>
              </div>

              <div className="press-archive-actions">
                <button
                  type="button"
                  className="press-action-overview"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(item);
                  }}
                >
                  Summary
                </button>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-action-read"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span>{item.ctaText || 'Read Article'} ↗</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="modal-content"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`press-modal-title-${selected.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close article overview"
              >
                Close
              </button>
              <span className="modal-category">
                {selected.source} · {selected.badge}
              </span>
              <h3 id={`press-modal-title-${selected.id}`} className="modal-title">
                {selected.title}
              </h3>
              <p className="modal-subtitle">{selected.subtitle}</p>
              <p className="modal-desc">{selected.longDescription || selected.description}</p>
              <div className="modal-actions">
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Read on {selected.source} ↗</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Press;
