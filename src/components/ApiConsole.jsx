import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// Edit the answers here
const CALLS = [
  { path: '/what-i-do', lines: [
    'Architect pub/sub integration pipelines connecting QAD ERP to external systems via Boomi, QIP, Kafka, SFTP, and REST.',
    'Write Progress 4GL (OpenEdge ABL) programs for CIM loads, QXtend mappings, and custom QAD module workflows.',
    'Migrate legacy QAD SE integrations to Adaptive ERP and refactor lookup logic into reusable modules.',
    'Trace production integration failures to root cause and optimize queries.',
  ] },
  { path: '/what-i-can-build', lines: [
    'Production-ready Spring Boot APIs with JWT auth, RBAC, and MySQL/PostgreSQL.',
    'Python automation, data pipelines, and AI-assisted workflow tools.',
    'Full-stack React apps and Scikit-learn ML models served via FastAPI.',
    '…and many more: I learn new stacks quickly, as I did with Progress 4GL, QAD, and Boomi.',
  ] },
  { path: '/what-i-have-done', links: ['#experience', '#experience', '#projects'], lines: [
    'AXP Technologies (2025–Present) — QAD ERP integrations, Boomi/QIP pipelines, and Progress 4GL backend logic and development.',
    'Alcatel-Lucent Enterprise (2021–2023) — REST API validation and Java/Vue.js maintenance on OmniVista 8770.',
    'Independent — 7 shipped full-stack/ML projects and 1 published blockchain research paper.',
  ] },
];

export default function ApiConsole({ children }) {
  const [tab, setTab] = useState(0);
  const [typed, setTyped] = useState(0);
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  const audio = useRef(null);
  const [muted, setMuted] = useState(false);

  // Browsers only allow sound after the visitor has clicked, tapped or pressed a key
  useEffect(() => {
    const unlock = () => {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audio.current = audio.current || new Ctx();
      audio.current.resume();
    };
    window.addEventListener('pointerup', unlock);
    window.addEventListener('keydown', unlock);
    return () => {
      window.removeEventListener('pointerup', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // A short sparkly arpeggio, pitched differently for each button
  const chime = (step) => {
    const ctx = audio.current;
    if (!ctx || muted) return;
    [1, 1.25, 1.5, 2].forEach((ratio, n) => {
      const t = ctx.currentTime + n * 0.06;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      if (document.documentElement.dataset.theme === '8bit') osc.type = 'square';
      osc.frequency.value = [1047, 1175, 1319][step] * ratio;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.05, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    });
  };
  const call = CALLS[tab];
  const total = call.lines.reduce((sum, line) => sum + line.length, 0);

  useEffect(() => {
    if (!seen) return undefined;
    if (reduced) { setTyped(total); return undefined; }
    const id = setInterval(() => setTyped((v) => Math.min(total, v + 3)), 18);
    return () => clearInterval(id);
  }, [seen, tab, total, reduced]);

  let used = 0;
  return (
    <div ref={ref} className="mx-auto max-w-4xl px-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
        {CALLS.map((c, i) => (
          <button key={c.path} type="button" aria-pressed={i === tab}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') chime(i); }}
            onClick={() => { if (window.matchMedia('(hover: none)').matches) chime(i); if (i !== tab) { setTab(i); setTyped(0); } }}
            className={`rounded-lg border px-4 py-2.5 font-mono text-sm transition ${i === tab ? 'border-cyan-400 bg-cyan-500/15 text-cyan-200' : 'border-slate-700 bg-slate-900/70 text-slate-400 hover:border-cyan-500/50'}`}>
            <span className="mr-2 font-bold text-emerald-400">GET</span>{c.path}
          </button>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-slate-700 bg-[#0b1120]/90 shadow-2xl shadow-cyan-950/40">
        <div className="flex justify-between border-b border-slate-800 px-4 py-2 font-mono text-xs">
          <span className="text-emerald-400">200 OK</span>
          <span className="hidden text-slate-500 sm:inline">anmol.api{call.path}</span>
          <button type="button" onClick={() => setMuted((m) => !m)} className="text-slate-400 hover:text-cyan-300">
            ♪ sound {muted ? 'off' : 'on'}
          </button>
        </div>
        <ul className="space-y-3 p-4 text-sm text-slate-200 sm:p-6 sm:text-base">
          {call.lines.map((line, i) => {
            const shown = Math.max(0, Math.min(line.length, typed - used));
            used += line.length;
            const text = <>{line.slice(0, shown)}<span className="opacity-0">{line.slice(shown)}</span></>;
            return (
              <li key={line} className="flex gap-3">
                <span aria-hidden="true" className="text-cyan-400">›</span>
                {call.links ? (
                  <a href={call.links[i]} className="hover:text-cyan-300 hover:underline">
                    {text}<span aria-hidden="true" className={`text-cyan-400 ${shown === line.length ? '' : 'opacity-0'}`}> →</span>
                  </a>
                ) : <span>{text}</span>}
              </li>
            );
          })}
        </ul>
        {tab === 0 && <div className="border-t border-slate-800 p-3 sm:p-5">{children}</div>}
      </div>
    </div>
  );
}
