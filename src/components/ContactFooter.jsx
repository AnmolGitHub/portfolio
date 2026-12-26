import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, Copy, Check } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SpotlightCard from './SpotlightCard';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const contactCards = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      value: personalInfo.phone,
      href: personalInfo.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/anmol22soni',
      href: personalInfo.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/AnmolGitHub',
      href: personalInfo.github,
      icon: Github,
      external: true,
    },
  ];

  return (
    <footer id="contact" className="relative border-t border-slate-800/80 pt-20 pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              05. Get In Touch
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s Build Something Reliable
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Open to Backend, Full-Stack, and Enterprise Integration opportunities (Remote or
              Relocation).
            </p>
          </div>

          {/* One-Click Copy Email Button */}
          <motion.button
            onClick={handleCopyEmail}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/20"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            {copied ? 'Email Copied!' : 'Copy Email Address'}
          </motion.button>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map(({ label, value, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="group block"
            >
              <SpotlightCard className="h-full p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/80 text-cyan-400 transition-colors group-hover:bg-cyan-500/15">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-slate-400">
                  {label}
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-slate-100 group-hover:text-cyan-300">
                  {value}
                </p>
              </SpotlightCard>
            </a>
          ))}
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-slate-800/70 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. Built with React, Tailwind CSS &amp;
            Framer Motion.
          </p>
          <p className="font-mono text-slate-500">{personalInfo.location}</p>
        </div>
      </div>

      {/* Floating "Copied!" Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-slate-900/95 px-4 py-3 text-sm font-medium text-emerald-300 shadow-xl backdrop-blur-md"
          >
            <Check className="h-4 w-4" />
            Copied <span className="font-mono text-white">{personalInfo.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
