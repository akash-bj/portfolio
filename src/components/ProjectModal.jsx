import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, AlertCircle, Cpu, GitBranch, Shield, Zap } from 'lucide-react';
import { Github } from './Icons';
import ArchitectureDiagram from './ArchitectureDiagram';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
        <motion.div
          className="modal"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal__close" onClick={onClose} aria-label="Close dialog">
            <X size={20} />
          </button>

          <div className="modal__header">
            <div className="modal__category">{project.category}</div>
            <h2 className="modal__title">{project.title}</h2>
            <p className="modal__subtitle">{project.subtitle}</p>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
              {project.status && (
                <span className="modal__badge">
                  <CheckCircle2 size={14} />
                  Status: {project.status}
                </span>
              )}
              {project.patentId && (
                <span className="modal__badge" style={{ borderColor: 'rgba(255, 107, 53, 0.4)', color: '#ff6b35' }}>
                  <Shield size={14} />
                  Patent ID: {project.patentId} (Filed / Pending)
                </span>
              )}
              {project.publication && (
                <span className="modal__badge" style={{ borderColor: 'rgba(78, 205, 196, 0.4)', color: '#4ecdc4' }}>
                  <Zap size={14} />
                  Published: {project.publication}
                </span>
              )}
              {project.note && (
                <span className="modal__badge" style={{ borderColor: 'rgba(255, 255, 255, 0.2)', color: 'var(--color-text-secondary)' }}>
                  {project.note}
                </span>
              )}
            </div>
          </div>

          <div className="modal__body">
            <div className="project-gallery" aria-label={`${project.title} project images`}>
              {project.images.map((image) => (
                <figure className="project-gallery__item" key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                  <figcaption>{image.alt}</figcaption>
                </figure>
              ))}
            </div>

            {/* The Problem Statement */}
            <div className="modal__section">
              <h4 className="modal__section-title">The Engineering Problem</h4>
              <p className="modal__text">{project.problem}</p>
            </div>

            {/* Architecture Flow & Diagram */}
            <div className="modal__section">
              <h4 className="modal__section-title">System Architecture &amp; Dataflow</h4>
              <ArchitectureDiagram projectId={project.id} showResearch={true} />
            </div>

            {/* Technical Implementation */}
            <div className="modal__section">
              <h4 className="modal__section-title">Implementation Breakdown</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {project.implementation.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                    <span style={{ color: 'var(--color-accent)', marginTop: '2px' }}>▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hardware list if IoT project */}
            {project.hardware && (
              <div className="modal__section">
                <h4 className="modal__section-title">Hardware Components &amp; Instrumentation</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {project.hardware.map((hw, idx) => (
                    <span key={idx} style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      padding: '4px 10px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '4px',
                      color: '#fff'
                    }}>
                      <Cpu size={14} color="var(--color-accent)" />
                      {hw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Research Extension for InboxAI */}
            {project.researchExtension && (
              <div className="modal__section" style={{
                background: 'rgba(255, 170, 0, 0.03)',
                border: '1px solid rgba(255, 170, 0, 0.2)',
                borderRadius: '8px',
                padding: '16px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <GitBranch size={18} color="var(--color-warning)" />
                  <h4 style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-warning)', fontFamily: 'var(--font-mono)' }}>
                    RESEARCH DIRECTION / PLANNED EXTENSION (NOT YET IN PRODUCTION)
                  </h4>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '10px', lineHeight: 1.5 }}>
                  {project.researchExtension.description}
                </p>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                  <strong>Key Pipeline Enhancements:</strong>
                  <ul style={{ paddingLeft: '18px', marginTop: '4px' }}>
                    {project.researchExtension.features.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                  <strong>Evaluation Dataset:</strong> {project.researchExtension.dataset} | <strong>Target Metrics:</strong> {project.researchExtension.metrics.join(', ')}
                </div>
              </div>
            )}

            {/* Dataset disclosure for Sentinel-AI */}
            {project.dataDisclosure && (
              <div className="modal__section" style={{
                background: 'rgba(78, 205, 196, 0.05)',
                border: '1px solid rgba(78, 205, 196, 0.3)',
                borderRadius: '8px',
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <AlertCircle size={20} color="#4ecdc4" style={{ flexShrink: 0 }} />
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                  <strong>Data Integrity Note:</strong> {project.dataDisclosure}
                </div>
              </div>
            )}

            {/* Additional development notes */}
            {project.additionalWork && (
              <div className="modal__section">
                <h4 className="modal__section-title">Additional Engineering &amp; Competitions</h4>
                <p className="modal__text">{project.additionalWork}</p>
              </div>
            )}

            {/* User flow for Food dispenser */}
            {project.userFlow && (
              <div className="modal__section">
                <h4 className="modal__section-title">User Interaction Workflow</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
                  {project.userFlow.map((step, idx) => (
                    <div key={idx} style={{
                      padding: '10px',
                      background: 'var(--color-bg-tertiary)',
                      borderRadius: '6px',
                      border: '1px solid var(--color-border)',
                      fontSize: '0.8rem'
                    }}>
                      <span style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                        0{idx + 1}.{' '}
                      </span>
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Classes for Poultry */}
            {project.classes && (
              <div className="modal__section">
                <h4 className="modal__section-title">Classification Classes</h4>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {project.classes.map((cls, idx) => (
                    <span key={idx} style={{
                      padding: '6px 14px',
                      borderRadius: '4px',
                      background: 'rgba(0, 255, 136, 0.1)',
                      border: '1px solid rgba(0, 255, 136, 0.3)',
                      color: 'var(--color-accent)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.85rem'
                    }}>
                      {cls}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Technologies */}
            <div className="modal__section">
              <h4 className="modal__section-title">Technologies &amp; Architecture Stack</h4>
              <div className="modal__tech-grid">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="modal__tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions / Links */}
            <div className="modal__section modal__links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <Github size={16} />
                  View GitHub Repository
                </a>
              )}
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline"
                >
                  <ExternalLink size={16} />
                  Launch Live Demo
                </a>
              )}
              <button
                type="button"
                className="btn btn--ghost"
                onClick={onClose}
              >
                Close Case Study
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
