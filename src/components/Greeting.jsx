import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const WORDS = ['Hi', 'Namastey'];
const COLORS = ['#22d3ee', '#38bdf8', '#60a5fa', '#818cf8', '#a5b4fc'];

export default function Greeting({ name }) {
  const [s, setS] = useState({ i: 0, n: 0, del: false });
  const word = WORDS[s.i % WORDS.length];
  useEffect(() => {
    const full = !s.del && s.n === word.length;
    const empty = s.del && s.n === 0;
    const next = full ? { ...s, del: true } : empty ? { i: s.i + 1, n: 0, del: false } : { ...s, n: s.n + (s.del ? -1 : 1) };
    const id = setTimeout(() => setS(next), full ? 1400 : s.del ? 80 : 170);
    return () => clearTimeout(id);
  }, [s, word]);

  return (
    <h1 aria-label={`Hi, I'm ${name}`} className="font-extrabold tracking-tight text-white">
      <span aria-hidden="true" className="block h-[1.3em] text-5xl text-cyan-300 sm:text-7xl">
        {word.slice(0, s.n)}<span className="animate-pulse">|</span>
      </span>
      <span aria-hidden="true" className="block text-4xl sm:text-5xl">
        I&apos;m{' '}
        {name.split(' ').map((part, p) => (
          <span key={part} className="mr-3 inline-block whitespace-nowrap">
            {[...part].map((ch, i) => (
              <motion.span key={i} className="inline-block" style={{ color: COLORS[(p * 5 + i) % 5] }}
                initial={{ opacity: 0, y: 40, rotate: -25 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.3 + (p * 5 + i) * 0.07, type: 'spring' }}
                whileHover={{ y: -14, scale: 1.25, transition: { delay: 0 } }}>
                {ch}
              </motion.span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
