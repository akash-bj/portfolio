import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, Building, Award } from 'lucide-react';
import { experience, education } from '../data/experience';

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section__header">
          <div className="section__label">SECTIONS 08 &amp; 10 — EXPERIENCE &amp; EDUCATION</div>
          <h2 className="section__title">Professional Journey &amp; Academics</h2>
          <p className="section__description">
            Production full-stack internship experience combined with rigorous electronics and systems engineering academics.
          </p>
        </div>

        <div className="experience__content">
          {/* Internship Experience */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <Briefcase size={20} color="var(--color-accent)" />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', margin: 0 }}>
                Software Internship
              </h3>
            </div>

            <div className="timeline">
              {experience.map((exp) => (
                <motion.div
                  key={exp.id}
                  className="timeline__item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="timeline__dot" />
                  <div className="timeline__date">{exp.duration}</div>
                  <h4 className="timeline__title">{exp.title}</h4>
                  <div className="timeline__subtitle" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ color: '#fff', fontWeight: 600 }}>{exp.company}</span>
                    <span style={{ color: 'var(--color-text-muted)' }}>•</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={12} /> {exp.location}
                    </span>
                    <span style={{ color: 'var(--color-text-muted)' }}>•</span>
                    <span style={{ color: 'var(--color-accent)' }}>Project: {exp.project}</span>
                  </div>

                  <div className="timeline__content" style={{ marginTop: '12px' }}>
                    <p style={{ marginBottom: '10px' }}>{exp.description}</p>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {exp.details.map((detail, idx) => (
                        <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem' }}>
                          <CheckCircle2 size={14} color="var(--color-accent)" style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
              <GraduationCap size={20} color="var(--color-accent)" />
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', margin: 0 }}>
                Academic Background
              </h3>
            </div>

            <div className="timeline">
              {education.map((edu) => (
                <motion.div
                  key={edu.id}
                  className="timeline__item"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="timeline__dot" />
                  <div className="timeline__date">{edu.duration || edu.year}</div>
                  <h4 className="timeline__title">{edu.degree}</h4>
                  <div className="timeline__subtitle" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ color: '#fff', fontWeight: 600 }}>{edu.institution}</span>
                  </div>

                  <div className="timeline__content" style={{ marginTop: '8px' }}>
                    {edu.department && (
                      <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '4px' }}>
                        Department: {edu.department}
                      </div>
                    )}
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      padding: '3px 10px',
                      borderRadius: '4px',
                      background: 'rgba(0, 255, 136, 0.08)',
                      border: '1px solid rgba(0, 255, 136, 0.25)',
                      color: 'var(--color-accent)',
                      marginTop: '6px'
                    }}>
                      <Award size={12} />
                      {edu.cgpa ? `Current CGPA: ${edu.cgpa}` : `Score: ${edu.score}`}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

