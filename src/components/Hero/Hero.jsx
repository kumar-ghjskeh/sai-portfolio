import { useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { gsap } from 'gsap';
import { Mail, ChevronDown } from 'lucide-react';

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);
import ChipModel from './ChipModel';

export default function Hero() {
  const lettersRef = useRef([]);
  const subtitleRef = useRef(null);
  const taglineRef = useRef(null);
  const btnsRef = useRef(null);
  const socialRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(lettersRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.04, duration: 0.6, ease: 'back.out(1.2)' }
    )
    .fromTo(subtitleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.2')
    .fromTo(taglineRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.2')
    .fromTo(btnsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, '-=0.1')
    .fromTo(socialRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 }, '-=0.1')
    .fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 }, '-=0.1');
  }, []);

  const name = 'SAI THOTA';

  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      padding: '80px clamp(20px,5vw,80px) 0',
    }}>
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse at 30% 50%, rgba(10,22,40,0.8) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>

      <div style={{
        width: '100%', display: 'grid', gridTemplateColumns: '3fr 2fr',
        gap: '40px', alignItems: 'center', position: 'relative', zIndex: 1,
        maxWidth: '1200px', margin: '0 auto',
      }}>
        <div>
          <span style={{
            fontFamily: "'JetBrains Mono',monospace", fontSize: '13px',
            color: '#FFB347', letterSpacing: '0.15em', display: 'block', marginBottom: '20px',
          }}>// Design Verification Engineer</span>

          <h1 style={{ overflow: 'hidden', marginBottom: '16px', lineHeight: 1.05 }}>
            {name.split('').map((char, i) => (
              <span
                key={i}
                ref={(el) => (lettersRef.current[i] = el)}
                style={{
                  display: 'inline-block',
                  fontFamily: "'Orbitron',sans-serif",
                  fontSize: 'clamp(48px,7vw,96px)',
                  fontWeight: 900,
                  color: '#E8EDF3',
                  letterSpacing: '-0.02em',
                  whiteSpace: char === ' ' ? 'pre' : 'normal',
                }}
              >{char}</span>
            ))}
          </h1>

          <p ref={subtitleRef} style={{
            fontFamily: "'Inter',sans-serif", fontSize: 'clamp(14px,2vw,18px)',
            color: '#00E5FF', letterSpacing: '0.3em', marginBottom: '20px',
            textTransform: 'uppercase',
          }}>ASIC · SoC · UVM · SystemVerilog</p>

          <p ref={taglineRef} style={{
            fontFamily: "'Inter',sans-serif", fontStyle: 'italic',
            fontSize: 'clamp(14px,1.5vw,17px)', color: '#FFB347',
            marginBottom: '36px', maxWidth: '460px', lineHeight: 1.6,
          }}>"Building silicon correctness — one assertion at a time."</p>

          <div ref={btnsRef} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '36px' }}>
            <a href="#projects" className="btn-primary">[ View Projects ]</a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">[ Download Resume ]</a>
          </div>

          <div ref={socialRef} style={{ display: 'flex', gap: '20px' }}>
            {[
              { icon: <GithubIcon />, href: 'https://github.com/Saikumar-Thota', label: 'GitHub' },
              { icon: <LinkedinIcon />, href: 'https://www.linkedin.com/in/saikumar-thota-2504b8370/', label: 'LinkedIn' },
              { icon: <Mail size={18}/>, href: 'mailto:saikumarthota120@gmail.com', label: 'Email' },
            ].map(({ icon, href, label }) => (
              <a key={label} href={href} aria-label={label} style={{
                color: '#7A8FA6', transition: 'color 0.2s, filter 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color='#00E5FF'; e.currentTarget.style.filter='drop-shadow(0 0 6px rgba(0,229,255,0.6))'; }}
              onMouseLeave={e => { e.currentTarget.style.color='#7A8FA6'; e.currentTarget.style.filter='none'; }}
              >{icon}</a>
            ))}
          </div>
        </div>

        <div style={{ height: 'clamp(300px,40vw,500px)', position: 'relative' }}>
          <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
            <Suspense fallback={null}>
              <ChipModel />
            </Suspense>
          </Canvas>
        </div>
      </div>

      <div ref={scrollRef} style={{
        position: 'absolute', bottom: '32px', left: '50%',
        transform: 'translateX(-50%)', textAlign: 'center',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
      }}>
        <ChevronDown size={20} color="#00E5FF" style={{ animation: 'bounce 2s ease-in-out infinite' }}/>
        <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)} }`}</style>
        <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'10px', color:'#7A8FA6', letterSpacing:'0.2em' }}>SCROLL</span>
      </div>
    </section>
  );
}
