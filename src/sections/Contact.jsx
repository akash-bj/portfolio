import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Award, Download, ArrowUpRight, Copy, Check } from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';
import { useState } from 'react';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText('bjakash2006@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactChannels = [
    {
      label: 'Email Address',
      value: 'bjakash2006@gmail.com',
      href: 'mailto:bjakash2006@gmail.com',
      icon: Mail,
      action: 'Send Email'
    },
    {
      label: 'Phone Contact',
      value: '+91 8610321023',
      href: 'tel:+918610321023',
      icon: Phone,
      action: 'Call Direct'
    },
    {
      label: 'LinkedIn Profile',
      value: 'linkedin.com/in/akash5552',
      href: 'https://linkedin.com/in/akash5552',
      icon: Linkedin,
      action: 'Connect'
    },
    {
      label: 'GitHub Repositories',
      value: 'github.com/akash-bj',
      href: 'https://github.com/akash-bj',
      icon: Github,
      action: 'View Profile'
    },
    {
      label: 'SkillRack Profile',
      value: 'ID: 476758',
      href: 'https://www.skillrack.com/profile/476758',
      icon: Award,
      action: 'Profile 476758'
    },
    {
      label: 'Primary Location',
      value: 'Tamil Nadu, India',
      href: null,
      icon: MapPin,
      action: 'Available for Relocation'
    }
  ];

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section__header">
          <div className="section__label">SECTION 11 — DIRECT CONTACT &amp; PROFILES</div>
          <h2 className="section__title">Initiate Collaboration</h2>
          <p className="section__description">
            Looking for a Java Backend Developer or software engineering contributor? Reach out through any channel below.
          </p>
        </div>

        <div className="contact__grid">
          {contactChannels.map((c, idx) => {
            const IconComp = c.icon;
            const CardContent = (
              <>
                <div className="contact-card__icon">
                  <IconComp size={20} />
                </div>
                <div className="contact-card__info">
                  <div className="contact-card__label">{c.label}</div>
                  <div className="contact-card__value" style={{ fontWeight: 600 }}>{c.value}</div>
                  <div style={{
                    fontSize: '0.72rem',
                    color: 'var(--color-accent)',
                    fontFamily: 'var(--font-mono)',
                    marginTop: '2px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    {c.action}
                    {c.href && <ArrowUpRight size={12} />}
                  </div>
                </div>
              </>
            );

            return c.href ? (
              <motion.a
                key={idx}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="contact-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                {CardContent}
              </motion.a>
            ) : (
              <motion.div
                key={idx}
                className="contact-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                {CardContent}
              </motion.div>
            );
          })}
        </div>

        <div className="contact__cta">
          <h3 className="contact__cta-title">Ready to discuss engineering roles?</h3>
          <p className="contact__cta-text">
            Available for software engineering and Java backend developer opportunities starting May 2027.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="mailto:bjakash2006@gmail.com?subject=Software%20Engineering%20Opportunity"
              className="btn btn--primary btn--lg"
            >
              <Mail size={18} />
              Write an Email
            </a>
            <button
              type="button"
              className="btn btn--outline btn--lg"
              onClick={copyEmail}
            >
              {copied ? <Check size={18} color="var(--color-accent)" /> : <Copy size={18} />}
              {copied ? 'Email Copied!' : 'Copy Email Address'}
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--lg"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
