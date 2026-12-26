import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function Drift({ word, reverse }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-45%', '0%'] : ['0%', '-45%']);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none overflow-hidden py-2">
      <motion.div style={{ x: reduced ? 0 : x, WebkitTextStroke: '1px rgba(103,232,249,0.3)' }}
        className="w-max whitespace-nowrap text-7xl font-extrabold text-transparent sm:text-9xl">
        {Array(5).fill(word).join(' · ')}
      </motion.div>
    </div>
  );
}
