import React, { useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, PROJECTS } from '../data/portfolioData';
import TiltCard from './TiltCard';

const SECTION_MAP = {
  home: '#home',
  about: '#about',
  stack: '#tech-universe',
  universe: '#tech-universe',
  lab: '#cyber-lab',
  radar: '#cyber-lab',
  fullstack: '#fullstack',
  skills: '#skills',
  projects: '#projects',
  certs: '#certifications',
  certifications: '#certifications',
  experience: '#experience',
  contact: '#contact',
};

const QUICK_COMMANDS = ['help', 'whoami', 'ls projects', 'ls certs', 'goto projects', 'clear'];

export default function InteractiveTerminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'OBSIDIAN CYBER CONSOLE // Safe Navigation Shell Ready.' },
    { type: 'system', text: 'Type "help" or tap a quick command below.' },
  ]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    if (lower === 'clear') {
      setHistory([{ type: 'system', text: 'Console cleared. Type "help" for commands.' }]);
      setInput('');
      return;
    }

    const nextEntries = [{ type: 'cmd', text: `shafin@obsidian:~$ ${cmd}` }];

    if (lower === 'help') {
      nextEntries.push({
        type: 'out',
        text: 'Commands: whoami | ls projects | ls certs | goto <home|about|stack|lab|fullstack|skills|projects|certs|experience|contact> | clear',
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
    } else if (lower === 'ls certs') {
      CERTIFICATIONS.forEach((c) => {
        nextEntries.push({
          type: 'out',
          text: `• ${c.title} — ${c.issuer}${c.date ? ` (${c.date})` : ''}`,
        });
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
          text: `Unknown section "${target}". Try: goto projects, goto skills, goto contact.`,
        });
      }
    } else {
      nextEntries.push({
        type: 'err',
        text: `Command not recognized: "${cmd}". Type "help" to view available commands.`,
      });
    }

    setHistory((prev) => [...prev.slice(-12), ...nextEntries]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  return (
    <TiltCard maxTilt={3}>
      <div
        className="glass-card card-sec"
        style={{
          marginTop: '2.5rem',
          overflow: 'hidden',
          borderTop: '2px solid var(--accent-neon)',
          background: 'linear-gradient(160deg, rgba(7, 17, 11, 0.94), rgba(3, 7, 5, 0.96))',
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
            background: 'rgba(11, 23, 16, 0.78)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: 9, height: 9, borderRadius: 99, background: '#00FF88' }} />
            <span style={{ width: 9, height: 9, borderRadius: 99, background: '#00C978' }} />
            <span style={{ width: 9, height: 9, borderRadius: 99, background: '#A3FF12' }} />
            <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--accent-silver)', marginLeft: '0.35rem' }}>
              <TerminalIcon size={13} style={{ verticalAlign: 'middle', marginRight: 6, color: '#00FF88' }} />
              obsidian-navigator // interactive-terminal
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
                  borderColor: 'rgba(0, 255, 136, 0.25)',
                  color: 'var(--accent-neon)',
                }}
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Output Window */}
        <div
          className="font-mono"
          style={{
            padding: '1rem 1.15rem',
            minHeight: '145px',
            maxHeight: '220px',
            overflowY: 'auto',
            fontSize: '0.8rem',
            lineHeight: 1.6,
            display: 'flex',
            flexDirection: 'column',
            gap: '0.28rem',
          }}
        >
          {history.map((entry, idx) => (
            <div
              key={idx}
              style={{
                color:
                  entry.type === 'cmd'
                    ? '#F5FFF8'
                    : entry.type === 'err'
                    ? '#FDA4AF'
                    : entry.type === 'system'
                    ? '#A3FF12'
                    : '#00FF88',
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
            background: 'rgba(3, 7, 5, 0.86)',
          }}
        >
          <label htmlFor="obsidian-terminal-input" className="sr-only">
            Terminal navigation command
          </label>
          <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--accent-neon)', flexShrink: 0 }}>
            $&gt;
          </span>
          <input
            id="obsidian-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter command (e.g. help, whoami, ls projects, goto skills)"
            className="font-mono terminal-input"
          />
          <button type="submit" className="btn btn-sec btn-sm" style={{ minHeight: 32, padding: '0.25rem 0.75rem' }}>
            Run
          </button>
        </form>
      </div>
    </TiltCard>
  );
}
