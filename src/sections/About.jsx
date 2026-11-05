import { motion } from 'framer-motion';
import { Server, Database, Brain, Cpu, Code2, ArrowUpRight } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Server,
      title: 'Java Backend & Spring Boot',
      text: 'Specialized in building REST APIs, service architectures, and dependency injection workflows using Spring Boot.'
    },
    {
      icon: Database,
      title: 'Hibernate, JPA & MySQL',
      text: 'Extensive hands-on ORM experience with entity mappings, JpaRepository abstractions, and relational schema optimization in MySQL.'
    },
    {
      icon: Brain,
      title: 'Practical AI Integration',
      text: 'Integrating LLM workflows (Gemini API) and deep learning models into backend pipelines for triage, summarization, and inference.'
    },
    {
      icon: Cpu,
      title: 'Hardware & IoT Integration',
      text: 'Connecting software services to the physical world using ESP32, MQTT brokers, relays, and sensor instrumentation.'
    }
  ];

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section__header">
          <div className="section__label">SECTION 03 — ABOUT ME</div>
          <h2 className="section__title">Engineering Background &amp; Focus</h2>
          <p className="section__description">
            Bridging rigorous backend software engineering with intelligent systems and physical hardware interaction.
          </p>
        </div>

        <div className="about__grid">
          <motion.div
            className="about__text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p>
              I am currently in my final year pursuing a Bachelor of Engineering in Electronics and Communication Engineering at <strong>K.L.N. College of Engineering</strong>, graduating in May 2027. My technical focus and passion lie squarely in <strong>software engineering and Java backend development</strong>.
            </p>

            <p>
              My transition from hardware fundamentals to backend software stemmed from a desire to build dependable, scalable systems that process real-world data. In software engineering, I specialize in <strong>Java, Spring Boot, Hibernate ORM, and Spring Data JPA</strong> with <strong>MySQL</strong>. I design clean REST APIs, implement reliable entity relationship mappings, and build secure third-party integrations using standards like OAuth 2.0.
            </p>

            <p>
              Beyond traditional CRUD services, I thrive on building <strong>complete end-to-end systems</strong>. Whether that involves integrating Google Gemini LLM pipelines for automatic email triage, synthesizing sensor datasets for predictive machine learning models, or orchestrating sub-second emergency machinery cutoff protocols over MQTT, I build solutions that connect software with physical operations.
            </p>

            <p>
              I have verified this mindset through real-world execution: developing production admin interfaces during a full-stack internship, filing an industrial safety patent (<strong>IN202641103368</strong>) after visiting 15 manufacturing units, and publishing research at national conferences.
            </p>

            <div style={{
              marginTop: '16px',
              padding: '16px 20px',
              background: 'var(--color-bg-card)',
              border: 'var(--border-default)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px'
            }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent)' }}>
                  CAREER TARGET
                </div>
                <div style={{ fontWeight: 600, color: '#fff', fontSize: '1rem', marginTop: '2px' }}>
                  Java Backend Developer / Software Engineer
                </div>
              </div>
              <a
                href="#projects"
                className="btn btn--outline btn--sm"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>View System Architecture</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="about__highlights"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {highlights.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div key={idx} className="about__highlight">
                  <div className="about__highlight-icon">
                    <IconComp size={22} />
                  </div>
                  <h3 className="about__highlight-title">{item.title}</h3>
                  <p className="about__highlight-text">{item.text}</p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

