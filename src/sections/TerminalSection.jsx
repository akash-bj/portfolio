import { motion } from 'framer-motion';
import Terminal from '../components/Terminal';

export default function TerminalSection({ onOpenProject }) {
  return (
    <section className="terminal-section" id="terminal">
      <div className="container">
        <div className="terminal-section__header">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="terminal-section__label mono">&gt; INTERACTIVE DEVELOPER WORKSPACE</div>
            <h2 className="terminal-section__title">Command-Driven System Inspection</h2>
            <p className="terminal-section__subtitle">
              Query backend skills, architectural flows, patents, and projects directly via an interactive CLI.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Terminal onOpenProject={onOpenProject} />
        </motion.div>
      </div>
    </section>
  );
}

