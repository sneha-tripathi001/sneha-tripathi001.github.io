import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { Cursor } from './components/Cursor';
import { CursorTrailCanvas } from './components/CursorTrailCanvas';
import { Nav } from './components/Nav';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/Chrome';
import { SoundProvider } from './components/Audio';
import { useRouter, RouterProvider } from './lib/router';
import { prefersReducedMotion, setLenis } from './lib/scroll';
import { ThemeProvider } from './lib/theme';
import { Footer } from './sections/Footer';
import { About } from './pages/About';
import { Achievements } from './pages/Achievements';
import { ContactPage } from './pages/ContactPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { Home } from './pages/Home';
import { Portfolio } from './pages/Portfolio';

gsap.registerPlugin(ScrollTrigger);

function Shell() {
  const { path } = useRouter();
  const [ready, setReady] = useState(false);
  const handleDone = useCallback(() => setReady(true), []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.4,
      smoothWheel: true,
    });
    setLenis(lenis);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      setLenis(null);
    };
  }, []);

  // Refresh scroll measurements on route changes
  useEffect(() => {
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 240);
    return () => window.clearTimeout(timer);
  }, [path, ready]);

  const page =
    path === '/about' ? (
      <About />
    ) : path === '/projects' || path === '/portfolio' ? (
      <Portfolio />
    ) : path === '/achievements' ? (
      <Achievements />
    ) : path === '/experience' ? (
      <ExperiencePage />
    ) : path === '/contact' ? (
      <ContactPage />
    ) : (
      <Home ready={ready} />
    );

  return (
    <>
      <Preloader onDone={handleDone} />

      <div className={`app-shell ${ready ? 'is-ready' : ''}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Cursor />

        {/* Subtle Lusion ScreenPaint fluid aura over clean off-white ground */}
        <CursorTrailCanvas />

        <Nav />
        <ScrollProgress />

        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            id="main"
            key={path}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            {page}
          </motion.main>
        </AnimatePresence>

        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <SoundProvider>
          <Shell />
        </SoundProvider>
      </RouterProvider>
    </ThemeProvider>
  );
}
