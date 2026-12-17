import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './sections/Hero';
import ProjectsSection from './sections/Projects';
import CareerSection from './sections/Career';
import ContactSection from './sections/Contact';

import TouchPortfolio from './sections/TouchPortfolio';

const compact = matchMedia(
  '(max-width: 1199px), (max-width: 1440px) and (pointer: coarse), (orientation: portrait), (max-height: 659px), (prefers-reduced-motion: reduce)',
);

// ── Progress indicator — Step 7: ref+DOM bypasses React reconciler on every scroll tick ──
function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
      if (barRef.current) {
        barRef.current.style.transform = 'scaleX(' + progress + ')';
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-px"
      style={{ background: 'rgba(240,240,240,0.04)' }}
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left"
        style={{
          background: 'linear-gradient(to right, rgba(240,240,240,0.3), rgba(240,240,240,0.8))',
          // No React state, no reconciler — direct DOM mutation keeps this at 60fps
          transform: 'scaleX(0)',
        }}
      />
    </div>
  );
}

// ── Back to top button ─────────────────────────────────────────────────────
function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-50 w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/30"
          style={{
            background: 'rgba(20,20,20,0.9)',
            border: '1px solid rgba(240,240,240,0.15)',
            color: '#888',
            backdropFilter: 'blur(8px)',
          }}
          whileHover={{ scale: 1.1, borderColor: 'rgba(240,240,240,0.35)', color: '#f0f0f0' }}
          whileTap={{ scale: 0.95 }}
          aria-label="Back to top"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [touch, setTouch] = useState(compact.matches);
  useEffect(() => {
    const update = () => setTouch(compact.matches);
    compact.addEventListener('change', update);
    return () => compact.removeEventListener('change', update);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:p-4 bg-black text-white"
      >
        Skip to main content
      </a>
      {touch ? (
        <TouchPortfolio />
      ) : (
        <>
          <header>
            <Navbar />
          </header>
          <BackToTop />
          <main id="main-content">
            <HeroSection />
            <ProjectsSection />
            <CareerSection />
            <ContactSection />
          </main>
        </>
      )}
    </MotionConfig>
  );
}
