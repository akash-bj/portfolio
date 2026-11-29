import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { projects, projectFilters } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import ArchitectureDiagram from '../components/ArchitectureDiagram';

export default function Projects({ onOpenModal }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const featuredProjects = projects.filter((p) => p.featured);

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.categories.includes(activeFilter));

  return (
    <section className="section" id="projects">
      <div className="container">
        {/* Featured Projects Header */}
        <div className="section__header">
          <div className="section__label">SECTION 04 — FEATURED ENGINEERING PROJECTS</div>
          <h2 className="section__title">Flagship Architectures &amp; Systems</h2>
          <p className="section__description">
            In-depth architectural breakdowns of systems developed with Spring Boot, hardware sensors, and machine learning pipelines.
          </p>
        </div>

        {/* Featured Projects List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', marginBottom: '80px' }}>
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              className="featured-project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                padding: 'clamp(24px, 4vw, 40px)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <img
                className="featured-project-card__image"
                src={project.images[0].src}
                alt={project.images[0].alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--color-accent)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em'
                    }}>
                      PROJECT 0{idx + 1} · {project.category}
                    </span>
                    {project.status && (
                      <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.7rem',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: project.patentId ? 'rgba(255, 107, 53, 0.15)' : 'rgba(0, 255, 136, 0.1)',
                        color: project.patentId ? '#ff6b35' : 'var(--color-accent)',
                        border: `1px solid ${project.patentId ? 'rgba(255, 107, 53, 0.3)' : 'rgba(0, 255, 136, 0.2)'}`
                      }}>
                        {project.status}
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 700, color: '#fff', margin: 0 }}>
                    {project.title}
                  </h3>
                  <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
                    {project.subtitle}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn btn--primary btn--sm"
                    onClick={() => onOpenModal(project)}
                  >
                    <span>Full Case Study</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Problem & High Level Solution */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '20px',
                marginBottom: '24px',
                padding: '16px',
                background: 'var(--color-bg-tertiary)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)'
              }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--color-accent)', marginBottom: '4px' }}>
                    PROBLEM STATEMENT
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                    {project.problem}
                  </p>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--color-accent)', marginBottom: '4px' }}>
                    ENGINEERING EXECUTION
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Interactive Architecture Flow directly inside the card */}
              <div style={{ marginBottom: '24px' }}>
                <ArchitectureDiagram projectId={project.id} showResearch={false} />
              </div>

              {/* Tech Stack Chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-muted)', marginRight: '6px' }}>
                  STACK:
                </span>
                {project.technologies.map((t, i) => (
                  <span
                    key={i}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      padding: '3px 8px',
                      background: 'var(--color-bg-primary)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '4px',
                      color: 'var(--color-text-secondary)'
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="section-divider" style={{ marginBottom: '80px' }} />

        {/* Project Explorer - Section 06 */}
        <div id="project-explorer">
          <div className="section__header" style={{ marginBottom: '32px' }}>
            <div className="section__label">SECTION 06 — PROJECT EXPLORER</div>
            <h2 className="section__title">All Engineering Repositories &amp; Builds</h2>
            <p className="section__description">
              Filter across Java backend, AI/ML, IoT/embedded systems, and full-stack implementations.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="filter-tabs">
            {projectFilters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`filter-tab ${activeFilter === tab.id ? 'filter-tab--active' : ''}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid of all matching projects */}
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenModal={onOpenModal}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
