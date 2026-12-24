import { useEffect, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import Footer from './components/Footer';
import HeroIntro from './components/HeroIntro';
import Navbar from './components/Navbar';
import Shortcuts from './components/Shortcuts';
import SmoothScroll from './components/SmoothScroll';
import CaseStudyRoute, { loadCaseStudy } from './pages/CaseStudyRoute';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { applyMeta, pageMeta } from './seo';
import { getLenis, isHomePath, onDocumentClick, SECTIONS, sectionOf } from './scroll';

/** Route changes: 300ms out, 400ms in (opacity + 8px rise). Instant under reduced motion. */
function Pages() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const navType = useNavigationType();
  const last = useRef(location.key);
  const positions = useRef({}); // scroll offset per history entry, so Back returns to the same spot
  const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect;
  useBeforePaint(() => {
    history.scrollRestoration = 'manual';
  }, []);
  useBeforePaint(() => {
    if (last.current === location.key) return;
    positions.current[last.current] = window.scrollY; // the old page is still on screen while it fades out
    last.current = location.key;
  }, [location.key]);
  const settle = () => {
    const saved = navType === 'POP' ? positions.current[location.key] : undefined;
    if (saved !== undefined) {
      window.scrollTo(0, saved);
      getLenis()?.resize();
      getLenis()?.scrollTo(saved, { immediate: true, force: true });
      return;
    }
    // After the new page mounts: go to /section (or a legacy #hash, which is cleaned from the URL), otherwise the top
    const legacy = location.hash.slice(1);
    const id = sectionOf(location.pathname) || (legacy === 'top' ? '' : legacy);
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    if (legacy) history.replaceState(history.state, '', target ? `/${id}` : '/');
  };
  const enter = () => {
    settle();
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };
  useEffect(() => { if (sectionOf(location.pathname) || location.hash) settle(); }, []); // // first load: the router's initial render does not fire onAnimationStart
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={isHomePath(location.pathname) ? '/' : location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] } }}
        exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.3 } }}
        onAnimationStart={(def) => def && typeof def === 'object' && def.opacity === 1 && enter()}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          {SECTIONS.map((id) => <Route key={id} path={`/${id}`} element={<Home />} />)}
          <Route path="/work/:slug" element={<CaseStudyRoute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => applyMeta(pageMeta(isHomePath(pathname) ? '/' : pathname)), [pathname]);
  useEffect(() => {
    document.addEventListener('click', onDocumentClick);
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 1500));
    idle(() => loadCaseStudy()); // so the first case study opens without a wait
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);
  return (
    <>
      <HeroIntro />
      <div id="app-shell">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SmoothScroll />
      <Shortcuts />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Pages />
      </main>
      <Footer />
      </div>
    </>
  );
}
