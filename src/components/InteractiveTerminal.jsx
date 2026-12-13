import React, { useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';
import TiltCard from './TiltCard';

const SECTION_MAP = {
  home: '#home',
  about: '#about',
  stack: '#tech-universe',
  sphere: '#tech-universe',
  universe: '#tech-universe',
  lab: '#cyber-lab',
  radar: '#cyber-lab',
  fullstack: '#fullstack',
  skills: '#skills',
  projects: '#projects',
  certs: '#certifications',
  certifications: '#certifications',
  experience: '#experience',
  education: '#education',
  services: '#services',
  resume: '#resume',
  contact: '#contact',
};

const QUICK_COMMANDS = ['help', 'whoami', 'ls projects', 'ls skills', 'ls certs', 'goto projects', 'clear'];

export default function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const outputRef = useRef(null);
  const [history, setHistory] = useState([
    { type: 'system', text: 'SHAFIN.PK // Interactive Engineering Shell Ready.' },
    { type: 'system', text: 'Type "help" or tap a quick command above.' },
  ]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev.slice(0, 19)]);
    setHistoryIdx(-1);

    const lower = cmd.toLowerCase();
    if (lower === 'clear') {
      setHistory([{ type: 'system', text: 'Console cleared. Type "help" for commands.' }]);
      setInput('');
      return;
    }

    const nextEntries = [{ type: 'cmd', text: `shafin@portfolio:~$ ${cmd}` }];

    if (lower === 'help') {
      nextEntries.push({
        type: 'out',
        text: 'Commands: whoami | ls projects | ls skills | ls certs | contact | resume | goto <section> | clear',
      });
    } else if (lower === 'whoami') {
      nextEntries.push({
        type: 'out',
        text: `${PROFILE.displayName} — ${PROFILE.professionalTitle} | ${PROFILE.educationSummary.college} (SGPA ${PROFILE.educationSummary.currentSGPA})`,
      });
    } else if (lower === 'ls projects') {
      PROJECTS.forEach((p) => {
        nextEntries.push({
          type: 'out',
          text: `[${p.code}] ${p.title} (${p.techStack.join(', ')})`,
        });
      });
    } else if (lower === 'ls skills') {
      SKILL_CATEGORIES.forEach((cat) => {
        nextEntries.push({
          type: 'out',
          text: `[${cat.name}] ${cat.items.map((i) => i.name).join(', ')}`,
        });
      });
    } else if (lower === 'ls certs') {
      CERTIFICATIONS.forEach((c) => {
        nextEntries.push({
          type: 'out',
          text: `• ${c.title} — ${c.issuer}${c.date ? ` (${c.date})` : ''}`,
        });
      });
    } else if (lower === 'contact') {
      nextEntries.push({
        type: 'out',
        text: `Email: ${PROFILE.contact.email} | Phone: ${PROFILE.contact.phone} | GitHub: ${PROFILE.contact.github}`,
      });
    } else if (lower === 'resume') {
      const el = document.querySelector('#resume');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      nextEntries.push({
        type: 'out',
        text: `Scrolling to Resume Library (${PROFILE.resumeFileName})`,
      });
    } else if (lower.startsWith('goto ')) {
      const target = lower.replace('goto ', '').trim();
      const selector = SECTION_MAP[target];
      if (selector) {
        const el = document.querySelector(selector);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        nextEntries.push({ type: 'out', text: `Navigating to section: ${selector}` });
      } else {
        nextEntries.push({
          type: 'err',
          text: `Unknown section "${target}". Try: goto projects, goto skills, goto certs, goto experience, goto contact.`,
        });
      }
    } else {
      nextEntries.push({
        type: 'err',
        text: `Command not recognized: "${cmd}". Type "help" to view available commands.`,
      });
    }

    setHistory((prev) => [...prev.slice(-14), ...nextEntries]);
    setInput('');
    window.setTimeout(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    }, 10);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
      e.preventDefault();
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <TiltCard maxTilt={3}>
      <div
        className="glass-card card-sec terminal-surface"
        style={{
          marginTop: '2.5rem',
          overflow: 'hidden',
          borderTop: '2px solid var(--accent-neon)',
          background: 'linear-gradient(160deg, rgba(11, 19, 38, 0.95), rgba(4, 7, 17, 0.97))',
        }}
      >
        {/* Terminal Header Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.6rem',
            padding: '0.75rem 1.15rem',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'rgba(15, 25, 48, 0.8)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: 9, height: 9, borderRadius: 99, background: '#22D3EE' }} />
            <span style={{ width: 9, height: 9, borderRadius: 99, background: '#38BDF8' }} />
            <span style={{ width: 9, height: 9, borderRadius: 99, background: '#10B981' }} />
            <span className="font-mono" style={{ fontSize: '0.76rem', color: '#CBD5E1', marginLeft: '0.35rem' }}>
              <TerminalIcon size={13} style={{ verticalAlign: 'middle', marginRight: 6, color: '#22D3EE' }} />
              shafin-console // interactive-terminal
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => executeCommand(cmd)}
                className="badge font-mono"
                style={{
                  fontSize: '0.69rem',
                  cursor: 'pointer',
                  borderColor: 'rgba(34, 211, 238, 0.28)',
                  background: 'rgba(6, 11, 24, 0.85)',
                  color: '#22D3EE',
                }}
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Output Window */}
        <div
          ref={outputRef}
          className="font-mono"
          style={{
            padding: '1rem 1.15rem',
            minHeight: '155px',
            maxHeight: '235px',
            overflowY: 'auto',
            fontSize: '0.8rem',
            lineHeight: 1.6,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.3rem',
          }}
        >
          {history.map((entry, idx) => (
            <div
              key={idx}
              style={{
                color:
                  entry.type === 'cmd'
                    ? '#F8FAFC'
                    : entry.type === 'err'
                    ? '#FDA4AF'
                    : entry.type === 'system'
                    ? '#34D399'
                    : '#22D3EE',
                wordBreak: 'break-word',
              }}
            >
              {entry.text}
            </div>
          ))}
        </div>

        {/* Input Row */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.7rem 1.15rem',
            borderTop: '1px solid var(--border-subtle)',
            background: 'rgba(4, 7, 17, 0.88)',
          }}
        >
          <label htmlFor="obsidian-terminal-input" className="sr-only">
            Terminal navigation command
          </label>
          <span className="font-mono" style={{ fontSize: '0.8rem', color: '#22D3EE', flexShrink: 0 }}>
            $&gt;
          </span>
          <input
            id="obsidian-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter command (e.g. help, whoami, ls skills, ls projects, goto contact)"
            className="font-mono terminal-input"
          />
          <button type="submit" className="btn btn-sec btn-sm" style={{ minHeight: 32, padding: '0.25rem 0.75rem', color: '#22D3EE' }}>
            Run
          </button>
        </form>
      </div>
    </TiltCard>
  );
}
