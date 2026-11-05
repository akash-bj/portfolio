import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight, Layers, Cpu, Award } from 'lucide-react';
import { Github } from './Icons';

export default function ProjectCard({ project, onOpenModal }) {
  return (
    <motion.div
      className="project-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      onClick={() => onOpenModal(project)}
    >
      <div className="project-card__visual">
        <div className="project-card__category">{project.category}</div>
        
        {/* Abstract visual graphic for the project */}
        <div className="project-card__visual-inner">
          <svg viewBox="0 0 200 120" style={{ width: '80%', height: '80%', opacity: 0.85 }} aria-hidden="true">
            <rect x="10" y="10" width="180" height="100" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" />
            <circle cx="40" cy="35" r="14" fill="rgba(0,255,136,0.12)" stroke="var(--color-accent)" strokeWidth="1.5" />
            <circle cx="100" cy="65" r="18" fill="rgba(0,255,136,0.08)" stroke="var(--color-accent)" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="160" cy="45" r="12" fill="rgba(0,255,136,0.15)" stroke="var(--color-accent)" strokeWidth="1.5" />
            
            <line x1="54" y1="40" x2="84" y2="58" stroke="var(--color-accent)" strokeWidth="1.2" strokeOpacity="0.4" />
            <line x1="118" y1="62" x2="148" y2="48" stroke="var(--color-accent)" strokeWidth="1.2" strokeOpacity="0.4" />
            
            <text x="100" y="102" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9" fontFamily="var(--font-mono)">
              SYS-ID: {project.id.toUpperCase()}
            </text>
          </svg>
        </div>

        {project.status && (
          <div style={{
            position: 'absolute',
            bottom: '10px',
            right: '12px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            padding: '2px 8px',
            borderRadius: '4px',
            background: project.status.includes('Patent') ? 'rgba(255, 107, 53, 0.2)' : 'rgba(0, 255, 136, 0.1)',
            color: project.status.includes('Patent') ? '#ff6b35' : 'var(--color-accent)',
            border: `1px solid ${project.status.includes('Patent') ? 'rgba(255, 107, 53, 0.4)' : 'rgba(0, 255, 136, 0.3)'}`
          }}>
            {project.status}
          </div>
        )}
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        <div className="project-card__tags">
          {project.technologies.slice(0, 5).map((tech, idx) => (
            <span key={idx} className="project-card__tag">
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="project-card__tag">+{project.technologies.length - 5} more</span>
          )}
        </div>

        <div className="project-card__actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => onOpenModal(project)}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <span>View Architecture &amp; Case Study</span>
            <ArrowRight size={14} />
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost btn--sm"
              title="View Source on GitHub"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <Github size={16} />
            </a>
          )}

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost btn--sm"
              title="Open Live Application"
              aria-label={`Live demo for ${project.title}`}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
