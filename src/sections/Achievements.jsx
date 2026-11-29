import { motion } from 'framer-motion';
import { FileText, BookOpen, Award, Sparkles, IndianRupee } from 'lucide-react';
import { achievements } from '../data/achievements';

const iconComponents = {
  FileText,
  BookOpen,
  Award,
  Sparkles,
  IndianRupee
};

export default function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <div className="section__header">
          <div className="section__label">SECTION 09 — ACHIEVEMENTS &amp; PUBLICATIONS</div>
          <h2 className="section__title">Patents, Research &amp; Certifications</h2>
          <p className="section__description">
            Recognized research contributions, intellectual property filings, and institutional honours.
          </p>
        </div>

        <div className="achievements__grid">
          {achievements.map((item, idx) => {
            const IconComp = iconComponents[item.icon] || Award;
            const isPatent = item.type === 'patent';
            const isPublication = item.type === 'publication';
            const isFunding = item.type === 'funding';

            return (
              <motion.div
                key={item.id}
                className="achievement-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                style={{
                  borderColor: isPatent
                    ? 'rgba(255, 107, 53, 0.4)'
                    : isPublication
                    ? 'rgba(78, 205, 196, 0.4)'
                    : isFunding
                    ? 'rgba(255, 217, 61, 0.3)'
                    : 'var(--color-border)'
                }}
              >
                {item.image && (
                  <img
                    className="achievement-card__image"
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div
                  className="achievement-card__icon"
                  style={{
                    background: isPatent
                      ? 'rgba(255, 107, 53, 0.12)'
                      : isPublication
                      ? 'rgba(78, 205, 196, 0.12)'
                      : isFunding
                      ? 'rgba(255, 217, 61, 0.12)'
                      : 'var(--color-accent-subtle)',
                    color: isPatent
                      ? '#ff6b35'
                      : isPublication
                      ? '#4ecdc4'
                      : isFunding
                      ? '#ffd93d'
                      : 'var(--color-accent)'
                  }}
                >
                  <IconComp size={24} />
                </div>

                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: isPatent ? '#ff6b35' : isPublication ? '#4ecdc4' : 'var(--color-accent)',
                  marginBottom: '4px'
                }}>
                  {item.title}
                </div>

                <h3 className="achievement-card__title">
                  {item.subtitle}
                </h3>

                <p className="achievement-card__description">
                  {item.description}
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--color-border)',
                  marginTop: 'auto'
                }}>
                  <span className="achievement-card__meta">
                    {item.meta}
                  </span>
                  {item.status && (
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      padding: '2px 6px',
                      borderRadius: '3px',
                      background: 'rgba(255, 107, 53, 0.1)',
                      color: '#ff6b35',
                      border: '1px solid rgba(255, 107, 53, 0.3)'
                    }}>
                      {item.status}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

