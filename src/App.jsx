import { MotionConfig } from 'framer-motion';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkExperience from './components/WorkExperience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import CursorSpotlight from './components/CursorSpotlight';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#11071f] text-white overflow-x-clip">
        <CursorSpotlight />
        <Navbar />
        <main>
          <Hero />
          <WorkExperience />
          <Projects />
          <Skills />
        </main>
        <Contact />
        <SpeedInsights />
      </div>
    </MotionConfig>
  );
}
