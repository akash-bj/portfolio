import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowDown, MapPin, GraduationCap, Calendar, Award } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';
import Button from '../components/Button';

const rotatingTexts = [
  'Java Backend Developer',
  'Spring Boot Engineer',
  'REST API Builder',
  'AI Integration Developer',
  'IoT Systems Builder',
];

function HeroVisual() {
  return (
    <div className="hero__visual">
      <svg viewBox="0 0 400 400" className="hero__visual-svg" aria-hidden="true">
        {/* Grid dots */}
        {Array.from({ length: 8 }).map((_, row) =>
          Array.from({ length: 8 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={60 + col * 40}
              cy={60 + row * 40}
              r="1.5"
              fill="rgba(255,255,255,0.08)"
            />
          ))
        )}
        {/* Connecting lines */}
        <motion.path
          d="M100,100 L180,140 L260,120 L300,180"
          stroke="rgba(0,255,136,0.3)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
        />
        <motion.path
          d="M120,200 L200,240 L280,200 L320,260"
          stroke="rgba(0,255,136,0.2)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.8 }}
        />
        <motion.path
          d="M140,280 L220,300 L300,280"
          stroke="rgba(0,255,136,0.15)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1.1 }}
        />
        {/* Node circles */}
        {[
          [100, 100], [180, 140], [260, 120], [300, 180],
          [120, 200], [200, 240], [280, 200], [320, 260],
          [140, 280], [220, 300], [300, 280]
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="4"
            fill="transparent"
            stroke="rgba(0,255,136,0.5)"
            strokeWidth="1"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
          />
        ))}
        {/* Central monogram */}
        <motion.text
          x="200"
          y="195"
          textAnchor="middle"
          fontSize="48"
          fontFamily="var(--font-mono)"
          fontWeight="800"
          fill="none"
          stroke="rgba(0,255,136,0.15)"
          strokeWidth="1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          A
        </motion.text>
        {/* Orbiting ring */}
        <motion.circle
          cx="200"
          cy="200"
          r="120"
          fill="none"
          stroke="rgba(0,255,136,0.08)"
          strokeWidth="0.5"
          strokeDasharray="4 8"
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        />
        <motion.circle
          cx="200"
          cy="200"
          r="160"
          fill="none"
          stroke="rgba(0,255,136,0.05)"
          strokeWidth="0.5"
          strokeDasharray="2 12"
          initial={{ rotate: 0 }}
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    </div>
  );
}

export default function Hero() {
  const [currentText, setCurrentText] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const target = rotatingTexts[currentText];

    if (isTyping) {
      if (displayText.length < target.length) {
        const timeout = setTimeout(() => {
          setDisplayText(target.slice(0, displayText.length + 1));
        }, 60);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => setIsTyping(false), 2000);
        return () => clearTimeout(timeout);
      }
    } else {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 30);
        return () => clearTimeout(timeout);
      } else {
        setCurrentText((prev) => (prev + 1) % rotatingTexts.length);
        setIsTyping(true);
      }
    }
  }, [displayText, isTyping, currentText]);

  return (
    <section className="hero" id="hero">
      <div className="hero__bg-grid" aria-hidden="true" />
      <div className="container hero__container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <span className="mono">Available for opportunities · May 2027</span>
          </div>

          <h1 className="hero__title">
            Engineering ideas{' '}
            <span className="hero__title-accent">into reality</span>
            <span className="hero__title-dot">.</span>
          </h1>

          <div className="hero__typing">
            <span className="hero__typing-prefix mono">&gt; </span>
            <span className="hero__typing-text mono">{displayText}</span>
            <span className="hero__typing-cursor" />
          </div>

          <p className="hero__description">
            I build backend systems, intelligent applications and practical solutions to real-world problems.
            Specializing in Java, Spring Boot, Hibernate & JPA, MySQL, and AI integration.
          </p>

          <div className="hero__actions">
            <Button
              variant="primary"
              icon={Github}
              href="https://github.com/akash-bj"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </Button>
            <Button
              variant="outline"
              icon={Linkedin}
              href="https://linkedin.com/in/akash5552"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </Button>
            <Button
              variant="outline"
              icon={Download}
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </Button>
          </div>

          <div className="hero__info-strip">
            <div className="hero__info-item">
              <GraduationCap size={14} />
              <span>Final-year ECE Student</span>
            </div>
            <div className="hero__info-item">
              <Calendar size={14} />
              <span>Graduating May 2027</span>
            </div>
            <div className="hero__info-item">
              <Award size={14} />
              <span>CGPA 8.63</span>
            </div>
            <div className="hero__info-item">
              <MapPin size={14} />
              <span>Tamil Nadu, India</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual-wrapper"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <HeroVisual />
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <a
          href="#terminal"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('terminal')?.scrollIntoView({ behavior: 'smooth' });
          }}
          aria-label="Explore projects"
        >
          <span className="hero__scroll-text mono">Explore</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}

