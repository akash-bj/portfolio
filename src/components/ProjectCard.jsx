import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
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
        <img
          className="project-card__image"
          src={project.images[0].src}
          alt={project.images[0].alt}
          loading="lazy"
          decoding="async"
        />
        <div className="project-card__category">{project.category}</div>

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
