import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Shortcuts from './components/Shortcuts';
import SmoothScroll from './components/SmoothScroll';
import CaseStudy from './pages/CaseStudy';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { applyMeta, pageMeta } from './seo';

/** Route changes: 300ms out, 400ms in (opacity + 8px rise). Instant under reduced motion. */
function Pages() {
  const location = useLocation();
  const reduce = useReducedMotion();
  const enter = () => {
    // After the new page mounts: honor #hash, otherwise start at the top, and move focus to the content
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] } }}
        exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.3 } }}
        onAnimationStart={(def) => def && typeof def === 'object' && def.opacity === 1 && enter()}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => applyMeta(pageMeta(pathname)), [pathname]);
  return (
    <div id="top">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SmoothScroll />
      <Shortcuts />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Pages />
      </main>
      <Footer />
    </div>
  );
}
