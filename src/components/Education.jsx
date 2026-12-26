import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, ExternalLink, Calendar } from 'lucide-react';
import { education, publications } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function Education() {
  return (
    <section id="education" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            04. Academic Background
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Education &amp; Publications
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Degrees */}
          {education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <SpotlightCard className="h-full p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    {edu.period}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{edu.degree}</h3>
                <p className="mt-1 text-sm font-medium text-cyan-300">{edu.institution}</p>
                <p className="mt-1 text-xs text-slate-400">{edu.location}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Publication Highlight */}
        {publications.map((pub) => (
          <motion.div
            key={pub.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-6"
          >
            <SpotlightCard className="p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                      Published Research Paper
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white">{pub.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{pub.journal}</p>
                  </div>
                </div>

                <a
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20"
                >
                  Read Paper
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
