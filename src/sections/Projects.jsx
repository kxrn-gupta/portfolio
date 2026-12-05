import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../data/projectsData';
import { navigate } from '../utils/navigate';
import './Projects.css';

const filterGroups = [
  { id: 'All', label: 'All Work' },
  { id: 'System & Utility', label: 'Systems' },
  { id: 'AI & Systems', label: 'AI Swarms' },
  { id: 'Enterprise & Media', label: 'Studios' },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected]);

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  const handleCopy = (text, id, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="projects" className="section projects" aria-label="Selected Systems and Creative Projects">
      <div className="container">
        <div className="projects-top-bar">
          <div className="section-title" style={{ marginBottom: 0 }}>
            <h2>Selected Work</h2>
          </div>

          {/* Live Interactive Domain Filter */}
          <div className="projects-filter-row" role="tablist" aria-label="Filter projects by domain">
            {filterGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === group.id}
                className={`project-filter-tab ${activeFilter === group.id ? 'project-filter-tab--active' : ''}`}
                onClick={() => setActiveFilter(group.id)}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Unboxed Tonal Editorial Grid */}
        <div className="projects-editorial-list">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              className="project-row-band"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setSelected(project)}
            >
              <div className="project-row-meta">
                <span className="project-row-cat">{project.category}</span>
                {project.statusBadge && (
                  <span className="project-row-status">{project.statusBadge}</span>
                )}
              </div>

              <div className="project-row-main">
                <h3 className="project-row-title">
                  <a
                    href={`/projects/${project.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      navigate(`/projects/${project.id}`);
                    }}
                  >
                    {project.title}
                  </a>
                </h3>
                <p className="project-row-subtitle">{project.subtitle}</p>
                <p className="project-row-desc">{project.description}</p>

                {project.command && (
                  <div className="terminal-install-inline" data-ui onClick={(e) => e.stopPropagation()}>
                    <code className="terminal-cmd">
                      <span>$</span> {project.command}
                    </code>
                    <button
                      type="button"
                      className="terminal-copy-btn"
                      onClick={(e) => handleCopy(project.command, project.id, e)}
                      aria-label={`Copy command ${project.command}`}
                    >
                      {copiedId === project.id ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                )}
              </div>

              <div className="project-row-actions">
                <a
                  href={`/projects/${project.id}`}
                  className="project-link-primary"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    navigate(`/projects/${project.id}`);
                  }}
                >
                  <span>Inspect Specs</span>
                  <span aria-hidden="true">→</span>
                </a>
                {project.externalUrl && (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-ext"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span>{project.ctaText || 'Visit'}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="projects-catalogue-footer">
          <a
            href="/projects"
            className="btn btn-secondary"
            onClick={(e) => {
              e.preventDefault();
              navigate('/projects');
            }}
          >
            <span>Open Full Technical Catalogue ({projectsData.length})</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      {/* Quick Detail Dialog (Only truly floating layer uses elevation) */}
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
              aria-labelledby={`project-modal-title-${selected.id}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close project details modal"
              >
                Close
              </button>

              <span className="modal-category">{selected.category}</span>
              <h3 id={`project-modal-title-${selected.id}`} className="modal-title">
                {selected.title}
              </h3>
              <p className="modal-subtitle">{selected.subtitle}</p>
              <p className="modal-desc">{selected.longDescription}</p>

              {selected.command && (
                <div className="terminal-install-inline" data-ui style={{ marginBottom: '24px' }}>
                  <code className="terminal-cmd">
                    <span>$</span> {selected.command}
                  </code>
                  <button
                    type="button"
                    className="terminal-copy-btn"
                    onClick={(e) => handleCopy(selected.command, `modal-${selected.id}`, e)}
                  >
                    {copiedId === `modal-${selected.id}` ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}

              <div className="modal-actions">
                <a
                  href={`/projects/${selected.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelected(null);
                    navigate(`/projects/${selected.id}`);
                  }}
                  className="btn btn-secondary"
                >
                  <span>Full Architecture Page →</span>
                </a>
                {selected.externalUrl && (
                  <a
                    href={selected.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>{selected.ctaText || 'Open Resource'} ↗</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
