import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Download } from 'lucide-react';
import { resumes } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-slate-700/80 bg-[#0F1629]/95 p-6 shadow-2xl shadow-cyan-950/50 backdrop-blur-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 id="resume-modal-title" className="text-lg font-bold text-white">
                  Download Tailored Resume
                </h3>
                <p className="text-sm text-slate-400">
                  Select the version aligned with your open role.
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close resume modal"
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {resumes.map((resume) => (
                <a
                  key={resume.title}
                  href={resume.file}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 transition-all hover:border-cyan-500/50 hover:bg-slate-800/80"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 transition-colors group-hover:bg-cyan-500/20">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-100 group-hover:text-cyan-300">
                        {resume.title}
                      </p>
                      <p className="text-xs text-slate-400">{resume.subtitle}</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors group-hover:border-cyan-500/40 group-hover:bg-cyan-500/10 group-hover:text-cyan-300">
                    <Download className="h-3.5 w-3.5" />
                    PDF
                  </span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
