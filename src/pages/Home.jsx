import About from '../components/About';
import Contact from '../components/Contact';
import Credentials from '../components/Credentials';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Credentials />
      <Contact />
    </>
  );
}
