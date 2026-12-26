import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const floatingBadges = [
  { label: 'Spring Boot', className: '-top-4 -right-3 border-cyan-500/40 text-cyan-300' },
  { label: 'Boomi / QAD ERP', className: '-bottom-4 -left-3 border-indigo-500/40 text-indigo-300' },
  { label: 'React + Python', className: 'top-1/2 -right-5 hidden sm:inline-flex border-sky-500/40 text-sky-300' },
];

export default function Hero({ onOpenResumeModal }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // GPU-accelerated parallax transforms
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const cardY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const badgeY = useTransform(scrollYProgress, [0, 1], ['0%', '-24%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-20 sm:py-28 lg:py-32"
    >
      {/* Parallax Ambient Glow & Tech Grid */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="bg-tech-grid absolute inset-0 opacity-70" />
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]" />
        <div className="absolute right-1/4 top-32 h-80 w-80 rounded-full bg-indigo-600/15 blur-[120px]" />
      </motion.div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Intro & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          {/* Terminal Status Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-4 py-1.5 font-mono text-xs text-cyan-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            {personalInfo.status}
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
          </h1>

          <p className="mt-3 text-lg font-medium text-slate-300 sm:text-xl">
            {personalInfo.headline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
            {personalInfo.pitch}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <MapPin className="h-4 w-4 text-cyan-400" />
            <span>{personalInfo.location}</span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition-shadow hover:shadow-cyan-500/40"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <motion.button
              onClick={onOpenResumeModal}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition-colors hover:border-cyan-500/50 hover:text-cyan-300"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </motion.button>
          </div>

          {/* Quick Icon Links */}
          <div className="mt-8 flex items-center gap-3">
            {[
              { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
              { icon: Github, href: personalInfo.github, label: 'GitHub' },
              { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={label !== 'Email' ? '_blank' : undefined}
                rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
                aria-label={label}
                whileHover={{ y: -3 }}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-400 transition-colors hover:border-cyan-500/40 hover:text-cyan-400"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Floating Interactive Code Card with Parallax */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative lg:col-span-5"
        >
          <div className="relative rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-5 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl">
            {/* Terminal Window Header */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span>engineer.profile.java</span>
              </div>
            </div>

            {/* Code Content */}
            <pre className="overflow-x-auto font-mono text-xs leading-6 text-slate-300 sm:text-[13px]">
              <code>
                <span className="text-indigo-400">public class</span>{' '}
                <span className="text-cyan-300">AnmolSoni</span> {'{\n'}
                {'  '}
                <span className="text-slate-500">// 4+ Years Enterprise Experience</span>
                {'\n'}
                {'  '}
                <span className="text-indigo-400">String</span> role ={' '}
                <span className="text-emerald-400">&quot;Software Engineer&quot;</span>;{'\n'}
                {'  '}
                <span className="text-indigo-400">String[]</span> core = {'{\n'}
                {'    '}
                <span className="text-emerald-400">&quot;Java / Spring Boot&quot;</span>,{'\n'}
                {'    '}
                <span className="text-emerald-400">&quot;React / SQL / Python&quot;</span>,{'\n'}
                {'    '}
                <span className="text-emerald-400">&quot;Boomi / QAD ERP / QIP&quot;</span>
                {'\n'}
                {'  }'};{'\n\n'}
                {'  '}
                <span className="text-indigo-400">boolean</span> openToWork ={' '}
                <span className="text-cyan-400">true</span>;{'\n'}
                {'}'}
              </code>
            </pre>

            {/* Parallax Floating Badges */}
            {floatingBadges.map((badge) => (
              <motion.span
                key={badge.label}
                style={{ y: badgeY }}
                whileHover={{ scale: 1.08 }}
                className={`absolute rounded-full border bg-[#0B0F19]/90 px-3 py-1 font-mono text-xs font-medium shadow-lg backdrop-blur-md ${badge.className}`}
              >
                {badge.label}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
