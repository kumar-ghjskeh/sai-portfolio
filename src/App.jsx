import { useState, useEffect } from 'react';
import { useLenis } from './hooks/useLenis';
import CircuitBackground from './canvas/CircuitBackground';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Reports from './components/Reports/Reports';
import Skills from './components/Skills/Skills';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/globals.css';

function CustomCursor() {
  useEffect(() => {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let dotX = 0, dotY = 0, ringX = 0, ringY = 0;
    let mx = 0, my = 0;

    const move = (e) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener('mousemove', move);

    let rafId;
    const loop = () => {
      dotX += (mx - dotX) * 0.5;
      dotY += (my - dotY) * 0.5;
      ringX += (mx - ringX) * 0.12;
      ringY += (my - ringY) * 0.12;
      if (dot) dot.style.transform = `translate(${dotX - 4}px, ${dotY - 4}px)`;
      if (ring) ring.style.transform = `translate(${ringX - 20}px, ${ringY - 20}px)`;
      rafId = requestAnimationFrame(loop);
    };
    loop();

    const interactables = document.querySelectorAll('a, button, [role="button"]');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', () => { dot?.classList.add('hover'); ring?.classList.add('hover'); });
      el.addEventListener('mouseleave', () => { dot?.classList.remove('hover'); ring?.classList.remove('hover'); });
    });

    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="cursor-dot" />
      <div className="cursor-ring" />
    </>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useLenis();

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      <CircuitBackground />
      <CustomCursor />
      {loaded && (
        <main style={{ position:'relative', zIndex:1 }}>
          <Navbar />
          <Hero />
          <About />
          <Projects />
          <Reports />
          <Skills />
          <Timeline />
          <Contact />
          <Footer />
        </main>
      )}
    </>
  );
}
