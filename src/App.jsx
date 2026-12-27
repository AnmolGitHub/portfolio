import ThemeSwitcher from './components/ThemeSwitcher';
import Pipeline, { ScrollBar } from './components/Pipeline';
import Backdrop from './components/Backdrop';
import Drift from './components/Drift';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import ContactFooter from './components/ContactFooter';

export default function App() {

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative isolate min-h-screen bg-[#0B0F19] text-slate-200">
      <Backdrop />
      <ScrollBar />
      <ThemeSwitcher />
        {/* Subtle global dot texture */}
        <div className="bg-tech-dots pointer-events-none fixed inset-0 -z-20 opacity-40" />

        <Navbar />

        <main>
          <Hero />
          <Pipeline />
          <Skills />
          <Drift word="INTEGRATIONS" reverse />
          <Experience />
          <Drift word="BACKEND" />
          <Projects />
          <Education />
        </main>

        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
