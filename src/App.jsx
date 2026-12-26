import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import ContactFooter from './components/ContactFooter';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0B0F19] text-slate-200">
        {/* Subtle global dot texture */}
        <div className="bg-tech-dots pointer-events-none fixed inset-0 -z-20 opacity-40" />

        <Navbar onOpenResumeModal={() => setResumeModalOpen(true)} />

        <main>
          <Hero onOpenResumeModal={() => setResumeModalOpen(true)} />
          <Skills />
          <Experience />
          <Projects />
          <Education />
        </main>

        <ContactFooter />

        <ResumeModal
          isOpen={resumeModalOpen}
          onClose={() => setResumeModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
