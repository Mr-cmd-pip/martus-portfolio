import Boot from './components/Boot';
import Navbar from './components/Navbar';
import Window from './components/Window';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="app-shell flex min-h-screen flex-col pb-14">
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
    </div>
  );
}
