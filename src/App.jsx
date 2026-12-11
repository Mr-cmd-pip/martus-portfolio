import Boot from './components/Boot';
import { lazy, Suspense, useEffect, useState } from 'react';
import PixelCursor from './components/PixelCursor';
import Navbar from './components/Navbar';
import Window from './components/Window';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Snake = lazy(() => import('./components/Snake'));
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function App() {
  const [playing, setPlaying] = useState(false);

  // Easter egg: the Konami code, or "play snake" in the terminal, opens the game
  useEffect(() => {
    let progress = 0;
    const onKey = (event) => {
      const typing = event.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName);
      if (typing) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      progress = key === KONAMI[progress] ? progress + 1 : key === KONAMI[0] ? 1 : 0;
      if (progress === KONAMI.length) {
        progress = 0;
        setPlaying(true);
      }
    };
    const onPlay = () => setPlaying(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('play-snake', onPlay);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('play-snake', onPlay);
    };
  }, []);

  return (
    <div className="app-shell flex min-h-screen flex-col pb-14">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex w-full min-w-0 max-w-6xl flex-1 flex-col gap-10 px-4 py-8 outline-none sm:px-8 sm:py-12"
      >
        <Window title="welcome.exe">
          <Hero />
        </Window>
        <Window title="projects/">
          <Projects />
        </Window>
        <Window title="about.txt">
          <About />
        </Window>
        <Window title="skills.sys">
          <Skills />
        </Window>
        <Window title="credentials/">
          <Certifications />
        </Window>
        <Window title="contact.sh">
          <Contact />
        </Window>
      </main>

      <Footer />
      <Navbar />
      <Boot />
      <PixelCursor />
      {playing && (
        <Suspense fallback={null}>
          <Snake onClose={() => setPlaying(false)} />
        </Suspense>
      )}
    </div>
  );
}
