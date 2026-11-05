import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Database, Server, Brain, Cpu, Terminal, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { projects } from '../data/projects';

export default function Skills({ onOpenProject }) {
  const [selectedSkill, setSelectedSkill] = useState(skillCategories[1].skills[0]); // Default to 'Spring Boot'

  const relatedProjects = selectedSkill
    ? projects.filter((project) => selectedSkill.projects?.includes(project.id))
    : [];

  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section__header">
          <div className="section__label">SECTION 07 — TECHNICAL COMPETENCIES</div>
          <h2 className="section__title">Backend &amp; Systems Specialization</h2>
          <p className="section__description">
            Transparent breakdown of technical capabilities. Select any skill to view verified implementations across real-world systems.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '32px', alignItems: 'start' }}>
          {/* Categories Grid */}
          <div className="skills__categories">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="skills__category">
                <div className="skills__category-title">
                  {cat.title}
                </div>
                <div className="skills__chips">
                  {cat.skills.map((skill) => {
                    const isSelected = selectedSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        className={`skill-chip ${isSelected ? 'skill-chip--active' : ''}`}
                        onClick={() => setSelectedSkill(skill)}
                      >
                        <span className="skill-chip__dot" />
                        <span>{skill.name}</span>
                        {skill.projects.length > 0 && (
                          <span style={{
                            fontSize: '0.65rem',
                            padding: '1px 5px',
                            borderRadius: '4px',
                            background: isSelected ? 'var(--color-accent)' : 'rgba(255,255,255,0.06)',
                            color: isSelected ? 'var(--color-bg-primary)' : 'var(--color-text-muted)',
                            fontWeight: 700
                          }}>
                            {skill.projects.length}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Technology Explorer Panel */}
          <div style={{ position: 'sticky', top: '90px' }}>
            <div style={{
              background: 'var(--color-bg-card)',
              border: '1px solid var(--color-border-accent)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px',
              boxShadow: 'var(--shadow-accent)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Sparkles size={18} color="var(--color-accent)" />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent)' }}>
                  TECHNOLOGY EXPLORER
                </span>
              </div>

              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                {selectedSkill ? selectedSkill.name : 'Select a technology'}
              </h3>

              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, marginBottom: '20px' }}>
                {selectedSkill && selectedSkill.projects.length > 0
                  ? `Applied in ${selectedSkill.projects.length} distinct system architecture${selectedSkill.projects.length > 1 ? 's' : ''}:`
                  : 'Core foundational tool utilized across development workflows and version control.'}
              </p>

              {relatedProjects.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {relatedProjects.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => onOpenProject(p)}
                      style={{
                        padding: '14px',
                        background: 'var(--color-bg-tertiary)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-accent)';
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--color-border)';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.9rem' }}>
                          {p.title}
                        </div>
                        <ArrowRight size={14} color="var(--color-accent)" />
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                        {p.category}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{
                  padding: '16px',
                  background: 'var(--color-bg-primary)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.8rem',
                  color: 'var(--color-text-muted)',
                  border: '1px solid var(--color-border)'
                }}>
                  Developer tool used continuously across all local code development, branching, and repository hosting.
                </div>
              )}

              <div style={{
                marginTop: '24px',
                paddingTop: '16px',
                borderTop: '1px solid var(--color-border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--color-text-muted)'
              }}>
                NOTE: Honest competency reporting. No synthetic percentage ratings.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
