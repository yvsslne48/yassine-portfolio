import { MotionConfig } from 'motion/react';
import { BackToTop } from './components/layout/BackToTop.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Navbar } from './components/layout/Navbar.jsx';
import { ScrollProgress } from './components/layout/ScrollProgress.jsx';
import { About } from './components/sections/About.jsx';
import { Contact } from './components/sections/Contact.jsx';
import { Hero } from './components/sections/Hero.jsx';
import { Journey } from './components/sections/Journey.jsx';
import { Languages } from './components/sections/Languages.jsx';
import { Projects } from './components/sections/Projects.jsx';
import { Skills } from './components/sections/Skills.jsx';
import { Marquee } from './components/ui/Marquee.jsx';
import { marqueeItems } from './data/skills.js';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <div className="border-y border-line bg-surface/40 py-5">
          <Marquee items={marqueeItems} />
        </div>
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Languages />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
