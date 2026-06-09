import { useEffect, useRef, useState } from 'react';

const navLinks = ['About', 'Projects', 'Reports', 'Skills', 'Contact'];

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
          position: 'fixed', top: 0, left: 0, right: 0, height: '60px',
          background: 'rgba(8,11,18,0.85)', backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(0,229,255,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 clamp(20px, 5vw, 60px)',
          zIndex: 1000,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{
            fontFamily: "'Orbitron', sans-serif", fontWeight: 800,
            fontSize: '20px', color: '#00E5FF', letterSpacing: '0.05em',
          }}>ST</span>
          <svg width="24" height="12" viewBox="0 0 24 12">
            <line x1="0" y1="6" x2="6" y2="6" stroke="#00E5FF" strokeWidth="0.8" opacity="0.4"/>
            <rect x="6" y="2" width="12" height="8" rx="1" stroke="#00E5FF" strokeWidth="0.8" fill="none" opacity="0.4"/>
            <line x1="18" y1="6" x2="24" y2="6" stroke="#00E5FF" strokeWidth="0.8" opacity="0.4"/>
          </svg>
        </div>

        <ul style={{ display: 'flex', gap: '36px', listStyle: 'none', margin: 0, padding: 0 }}
          className="hidden md:flex">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                onClick={() => scrollTo(link)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif", fontSize: '13px',
                  fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: active === link ? '#00E5FF' : '#7A8FA6',
                  textShadow: active === link ? '0 0 12px rgba(0,229,255,0.6)' : 'none',
                  transition: 'color 0.2s, text-shadow 0.2s',
                  padding: '4px 0',
                  borderBottom: active === link ? '1px solid #00E5FF' : '1px solid transparent',
                }}
              >{link}</button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', gap: '5px',
          }}
        >
          {[0,1,2].map((i) => (
            <span key={i} style={{
              display: 'block', width: '22px', height: '1.5px',
              background: '#00E5FF', borderRadius: '2px',
              transition: 'transform 0.3s',
            }}/>
          ))}
        </button>
      </nav>

      {menuOpen && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(8,11,18,0.97)',
          zIndex: 999, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: '32px',
        }}>
          {navLinks.map((link) => (
            <button key={link} onClick={() => scrollTo(link)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: "'Orbitron', sans-serif", fontSize: '24px',
              color: '#E8EDF3', letterSpacing: '0.1em',
            }}>{link}</button>
          ))}
        </div>
      )}
    </>
  );
}
