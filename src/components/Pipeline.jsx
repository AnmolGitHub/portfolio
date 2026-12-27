import { Fragment, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';
import ApiConsole from './ApiConsole';
import { projects } from '../data/portfolioData';

const STEPS = [['QAD ERP', 'source'], ['Boomi / QIP', 'transform'], ['REST API', 'deliver'], ['SQL', 'reconcile']];
const TECH = ['Java', 'Spring Boot', 'SQL', 'Boomi', 'QAD', 'REST', 'FastAPI', 'Python', 'React', 'PostgreSQL', 'MySQL', 'Postman', 'Progress 4GL'];

export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }}
    className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400" />;
}

export default function Pipeline() {
  // 3D tilt that follows the mouse on every card marked data-card
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return undefined;
    let last;
    const move = (e) => {
      const card = e.target.closest?.('[data-card]');
      if (last && last !== card) last.style.transform = '';
      last = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) translateY(-4px)`;
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  const stats = [['4+', 'years in software'], [projects.length, 'projects'], ['1', 'published paper']];
  return (
    <div className="space-y-12 py-12">
      <ApiConsole>
        <p className="mb-5 text-center font-mono text-xs text-emerald-400">// data flows I work on</p>
        <div className="flex items-center">
          {STEPS.map(([name, verb], i) => (
            <Fragment key={name}>
              {i > 0 && <div className="wire" />}
              <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.15 }} className="shrink-0 rounded-xl border border-cyan-500/40 bg-slate-900/80 px-1 py-2 text-center sm:px-5 sm:py-4">
                <div className="text-[10px] font-bold text-white sm:text-base">{name}</div>
                <div className="font-mono text-[8px] text-slate-400 sm:text-xs">{verb}</div>
              </motion.div>
            </Fragment>
          ))}
        </div>
        </ApiConsole>
        <div className="mx-auto grid max-w-4xl grid-cols-3 gap-3 px-4 text-center">
          {stats.map(([n, label]) => (
            <div key={label}>
              <div className="text-4xl font-extrabold text-cyan-300 sm:text-6xl">{n}</div>
              <div className="text-xs text-slate-400 sm:text-sm">{label}</div>
            </div>
          ))}
        </div>
      <div aria-hidden="true" className="overflow-hidden py-4">
        <div className="-rotate-1 border-y border-slate-800 bg-slate-900/80 py-3">
          <div className="marquee flex w-max font-mono text-sm text-slate-300">
            {[...TECH, ...TECH].map((t, i) => <span key={i} className="mr-10 whitespace-nowrap">{t} <span className="ml-8 text-cyan-400">◆</span></span>)}
          </div>
        </div>
      </div>
    </div>
  );
}
