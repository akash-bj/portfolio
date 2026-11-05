import { Mail, Heart } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <span>AKASH</span>.DEV &copy; {new Date().getFullYear()}
          </div>

          <div className="footer__links">
            <a
              href="https://github.com/akash-bj"
              className="footer__link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/akash5552"
              className="footer__link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href="mailto:bjakash2006@gmail.com"
              className="footer__link"
              aria-label="Email"
            >
              <Mail size={16} />
              Email
            </a>
          </div>

          <div className="footer__status">
            <span className="footer__status-dot" />
            Built with <Heart size={12} style={{ color: '#ff6b6b' }} /> using React
          </div>
        </div>
      </div>
    </footer>
  );
}

