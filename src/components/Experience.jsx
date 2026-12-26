import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            02. Career Journey
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Professional Experience
          </h2>
        </motion.div>

        {/* Vertical Glowing Timeline */}
        <div className="relative ml-3 border-l-2 border-slate-800 pl-8 sm:ml-4 sm:pl-10">
          {/* Glowing vertical accent gradient */}
          <div
            className="pointer-events-none absolute -left-[2px] top-0 h-full w-[2px] bg-gradient-to-b from-cyan-400 via-indigo-500 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <motion.div
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Glowing Timeline Node */}
                <span className="absolute -left-[41px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#0B0F19] shadow-[0_0_14px_rgba(34,211,238,0.6)] sm:-left-[49px]">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                </span>

                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6 backdrop-blur-md transition-colors hover:border-cyan-500/40"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-cyan-400" />
                        <h3 className="text-lg font-bold text-white">{exp.company}</h3>
                      </div>
                      <p className="mt-1 text-sm font-medium text-cyan-300">{exp.role}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1 font-mono">
                        <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
