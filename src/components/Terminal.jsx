import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles } from 'lucide-react';
import { projects } from '../data/projects';
import { skillCategories } from '../data/skills';
import { experience, education } from '../data/experience';
import { achievements } from '../data/achievements';

const WELCOME_MESSAGE = [
  { type: 'output', text: 'AKASH.DEV Interactive Shell [Version 1.0.4]' },
  { type: 'output', text: 'Type "help" to view available commands, or click any command shortcut below.' },
  { type: 'dim', text: '--------------------------------------------------------------------------------' }
];

const QUICK_COMMANDS = ['help', 'about', 'skills', 'projects', 'experience', 'education', 'achievements', 'contact', 'clear'];
const RESUME_PATH = '/UPD_RESUME.pdf';

export default function Terminal({ onOpenProject }) {
  const [history, setHistory] = useState(WELCOME_MESSAGE);
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalBodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = RESUME_PATH;
    link.download = 'UPD_RESUME.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const executeCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const cmdLower = trimmed.toLowerCase();
    const newHistory = [...history, { type: 'input', text: trimmed }];

    setCmdHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    switch (cmdLower) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `Available commands:
  help         - Display this help manual
  about        - Overview of background, specialization & career goals
  skills       - View categorized technical competencies
  projects     - List all 6 engineering projects
  experience   - Professional software internship details
  education    - Degree, college, CGPA, and schooling details
  achievements - Patents, conference publications & honors
  contact      - Contact info (Email, Phone, GitHub, LinkedIn, SkillRack)
  github       - Open GitHub profile (https://github.com/akash-bj)
  linkedin     - Open LinkedIn profile (https://linkedin.com/in/akash5552)
  resume       - Download resume (/UPD_RESUME.pdf)
  clear        - Clear the terminal screen`
        });
        break;

      case 'about':
        newHistory.push({
          type: 'accent',
          text: `Akash B J — Java Backend Developer
Location: Tamil Nadu, India | Education: K.L.N. College of Engineering (ECE, May 2027)`
        });
        newHistory.push({
          type: 'output',
          text: `I am an engineering student specializing in Java backend development, Spring Boot, Hibernate/JPA, and relational database systems.
I bridge robust backend services with real-world applications — integrating Gemini LLM APIs, building OAuth 2.0 pipelines, and integrating physical hardware via MQTT.`
        });
        break;

      case 'skills':
        skillCategories.forEach((cat) => {
          const names = cat.skills.map((s) => s.name).join(', ');
          newHistory.push({
            type: 'output',
            text: `[${cat.title}]: ${names}`
          });
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'accent',
          text: '--- ALL 6 SYSTEM PROJECTS ---'
        });
        projects.forEach((p, idx) => {
          newHistory.push({
            type: 'output',
            text: `0${idx + 1}. ${p.title} (${p.category})
    Status: ${p.status} | Tech: ${p.technologies.slice(0, 4).join(', ')}...`
          });
        });
        newHistory.push({
          type: 'dim',
          text: 'Tip: Scroll down to the Projects section or Project Explorer for interactive architecture diagrams.'
        });
        break;

      case 'experience':
        experience.forEach((exp) => {
          newHistory.push({
            type: 'accent',
            text: `${exp.title} @ ${exp.company} (${exp.duration})`
          });
          newHistory.push({
            type: 'output',
            text: `Location: ${exp.location} | Project: ${exp.project}
- ${exp.details.join('\n- ')}`
          });
        });
        break;

      case 'education':
        education.forEach((edu) => {
          newHistory.push({
            type: 'output',
            text: `* ${edu.degree || 'Schooling'} — ${edu.institution}
  ${edu.department ? `Dept: ${edu.department} | ` : ''}${edu.duration || edu.year} | ${edu.cgpa ? `CGPA: ${edu.cgpa}` : `Score: ${edu.score}`}`
          });
        });
        break;

      case 'achievements':
        achievements.forEach((ach) => {
          newHistory.push({
            type: 'accent',
            text: `[${ach.title}] ${ach.subtitle}`
          });
          newHistory.push({
            type: 'output',
            text: `  Details: ${ach.description} (${ach.meta})`
          });
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: `Contact & Profiles:
- Email: bjakash2006@gmail.com
- Phone: +91 8610321023
- Location: Tamil Nadu, India
- GitHub: https://github.com/akash-bj
- LinkedIn: https://linkedin.com/in/akash5552
- SkillRack Profile ID: 476758`
        });
        break;

      case 'github':
        newHistory.push({
          type: 'output',
          text: 'Opening GitHub profile in new tab: https://github.com/akash-bj'
        });
        window.open('https://github.com/akash-bj', '_blank');
        break;

      case 'linkedin':
        newHistory.push({
          type: 'output',
          text: 'Opening LinkedIn profile in new tab: https://linkedin.com/in/akash5552'
        });
        window.open('https://linkedin.com/in/akash5552', '_blank');
        break;

      case 'resume':
        newHistory.push({
          type: 'output',
          text: 'Downloading Resume document: /UPD_RESUME.pdf'
        });
        downloadResume();
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'output--dim',
          text: `command not found: "${trimmed}". Type "help" to see valid commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIndex = historyIndex + 1 < cmdHistory.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIndex);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <div className="terminal" onClick={() => inputRef.current?.focus()}>
      <div className="terminal__header">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--yellow" />
        <span className="terminal__dot terminal__dot--green" />
        <div className="terminal__title">
          <TerminalIcon size={12} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
          akash@workspace:~ (interactive-cli)
        </div>
      </div>

      <div className="terminal__body" ref={terminalBodyRef}>
        {history.map((item, idx) => (
          <div key={idx} className="terminal__line">
            {item.type === 'input' ? (
              <div className="terminal__input-line">
                <span className="terminal__prompt">akash@dev:~$</span>
                <span className="terminal__command">{item.text}</span>
              </div>
            ) : item.type === 'accent' ? (
              <pre className="terminal__output terminal__output--accent">{item.text}</pre>
            ) : item.type === 'dim' ? (
              <pre className="terminal__output terminal__output--dim">{item.text}</pre>
            ) : (
              <pre className="terminal__output">{item.text}</pre>
            )}
          </div>
        ))}

        <div className="terminal__input-line">
          <span className="terminal__prompt">akash@dev:~$</span>
          <input
            ref={inputRef}
            type="text"
            className="terminal__input"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Terminal input"
            autoFocus
          />
        </div>
      </div>

      <div style={{
        padding: '8px 16px',
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid var(--color-border)',
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '6px'
      }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Sparkles size={12} color="var(--color-accent)" /> Quick commands:
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              executeCommand(cmd);
            }}
            style={{
              background: 'var(--color-bg-tertiary)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-accent)',
              fontSize: '0.7rem',
              padding: '2px 8px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)'
            }}
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
