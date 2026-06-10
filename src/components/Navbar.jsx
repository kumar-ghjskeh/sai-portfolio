import { useEffect, useRef, useState } from 'react';

const navLinks = ['About', 'Projects', 'Reports', 'Skills', 'Experience', 'Contact'];

export default function Navbar() {
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const observers = navLinks.map((link) => {
      const section = document.getElementById(link.toLowerCase());
      if (!section) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(link); },
        { threshold: 0.4 }
      );
      obs.observe(section);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        ref={navRef}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, height: '64px',
          background: 'rgba(5,5,6,0.7)', backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 clamp(20px, 5vw, 60px)',
          zIndex: 1000,
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
          <div style={{
            width: '30px', height: '30px', background: '#FAFAF7', borderRadius: '3px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: "'Anton', sans-serif", fontSize: '17px', color: '#0A0A0C',
          }}>S</div>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace", fontWeight: 600,
            fontSize: '14px', color: '#F2F2EE', letterSpacing: '0.12em',
          }}>THOTA<span style={{ color:'#E8112D' }}>_DV</span></span>
        </div>

        {/* Desktop nav */}
        <ul style={{ display: 'flex', gap: '30px', listStyle: 'none', margin: 0, padding: 0 }}
          className="hidden md:flex">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: "'JetBrains Mono', monospace", fontSize: '12px',
                  fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase',
                  color: active === link ? '#F2F2EE' : '#8A8A93',
                  transition: 'color 0.2s',
                  padding: '4px 0', position: 'relative',
                }}
              >
                {active === link && <span style={{ color:'#E8112D', marginRight:'5px' }}>/</span>}
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          aria-label="Menu"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', gap: '5px',
          }}
        >
          {[0,1,2].map((i) => (
            <span key={i} style={{
              display: 'block', width: '22px', height: '2px',
              background: '#E8112D', borderRadius: '2px',
            }}/>
          ))}
        </button>
      </nav>

      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(5,5,6,0.97)',
          zIndex: 999, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '28px',
        }}>
          {navLinks.map((link) => (
            <button key={link} onClick={() => scrollTo(link)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: "'Anton', sans-serif", fontSize: '30px',
              color: '#F2F2EE', letterSpacing: '0.04em', textTransform: 'uppercase',
            }}>{link}</button>
          ))}
        </div>
      )}
    </>
  );
}
