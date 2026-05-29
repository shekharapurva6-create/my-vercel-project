import { useState } from 'react';
import { Loader } from './components/ui/Loader';
import { Navbar } from './components/ui/Navbar';
import { MouseFollower } from './components/motion/MouseFollower';
import { Hero } from './components/sections/Hero';
import { MarqueeGallery } from './components/sections/MarqueeGallery';
import { About } from './components/sections/About';
import { SkillsUniverse } from './components/sections/SkillsUniverse';
import { Services } from './components/sections/Services';
import { MotionReel } from './components/sections/MotionReel';
import { Projects } from './components/sections/Projects';
import { Timeline } from './components/sections/Timeline';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Global Effects */}
      <div className="grain-overlay" />
      <div className="vignette-overlay" />
      
      {/* Mouse Interaction */}
      <MouseFollower />

      {/* Cinematic Preloader */}
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <main className="bg-[#0C0C0C] text-[#D7E2EA] overflow-x-hidden relative">
          <Navbar />
          <Hero />
          <MarqueeGallery />
          <About />
          <SkillsUniverse />
          <Services />
          <MotionReel />
          <Projects />
          <Timeline />
          <Testimonials />
          <Contact />
          <Footer />
        </main>
      )}
    </>
  );
}

export default App;
