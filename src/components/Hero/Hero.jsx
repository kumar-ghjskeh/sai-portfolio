import { useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { gsap } from 'gsap';
import { Mail, ChevronDown } from 'lucide-react';
import ChipModel from './ChipModel';

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);
const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// Orbiting skill chips (video-1 ring concept) — white chips, colored labels
const orbitSkills = [
  { label: 'SV',   color: '#E8112D' },
  { label: 'UVM',  color: '#1B49E0' },
  { label: 'AXI4', color: '#FFC233' },
  { label: 'VCS',  color: '#19C37D' },
  { label: 'CDC',  color: '#E8112D' },
  { label: 'SVA',  color: '#1B49E0' },
  { label: 'C++',  color: '#FFC233' },
  { label: 'RTL',  color: '#19C37D' },
];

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
      { y: 80, opacity: 0, rotateX: -40 },
      { y: 0, opacity: 1, rotateX: 0, stagger: 0.035, duration: 0.7, ease: 'expo.out' }
    )
    .fromTo(subtitleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.3')
    .fromTo(taglineRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.2')
    .fromTo(btnsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, '-=0.1')
    .fromTo(socialRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 }, '-=0.1')
    .fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4 }, '-=0.1');
  }, []);

  const name = 'SAI KUMAR THOTA';

  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden',
      padding: '90px clamp(20px,5vw,80px) 0',
    }}>
      {/* Layered atmospheric bg */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 72% 50%, rgba(232,17,45,0.10) 0%, transparent 60%), radial-gradient(ellipse 50% 60% at 20% 70%, rgba(27,73,224,0.08) 0%, transparent 60%)',
      }}/>
      {/* faint grid */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.4,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        backgroundSize: '64px 64px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 80%)',
      }}/>

      <div style={{
        width: '100%', display: 'grid', gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)',
        gap: '40px', alignItems: 'center', position: 'relative', zIndex: 1,
        maxWidth: '1240px', margin: '0 auto',
      }} className="hero-grid">
        {/* LEFT */}
        <div>
          <span style={{
            fontFamily: "'JetBrains Mono',monospace", fontSize: '12px',
            color: '#FFC233', letterSpacing: '0.28em', textTransform: 'uppercase',
            display: 'inline-flex', alignItems: 'center', gap: '10px', marginBottom: '24px',
          }}>
            <span style={{ width: '8px', height: '8px', background: '#19C37D', borderRadius: '50%', boxShadow: '0 0 8px #19C37D', display: 'inline-block' }}/>
            Design Verification Engineer
          </span>

          <h1 style={{ marginBottom: '22px', lineHeight: 0.86, perspective: '600px' }}>
            {name.split(' ').map((word, wi) => (
              <span key={wi} style={{ display: 'block', overflow: 'hidden' }}>
                {word.split('').map((char, ci) => {
                  const idx = `${wi}-${ci}`;
                  return (
                    <span
                      key={idx}
                      ref={(el) => lettersRef.current.push(el)}
                      style={{
                        display: 'inline-block',
                        fontFamily: "'Anton',sans-serif",
                        fontSize: 'clamp(48px,8vw,120px)',
                        fontWeight: 400,
                        color: wi === 1 ? '#E8112D' : '#F2F2EE',
                        letterSpacing: '0.005em',
                        textTransform: 'uppercase',
                      }}
                    >{char}</span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p ref={subtitleRef} style={{
            fontFamily: "'JetBrains Mono',monospace", fontSize: 'clamp(13px,1.6vw,16px)',
            color: '#8A8A93', letterSpacing: '0.22em', marginBottom: '20px', textTransform: 'uppercase',
          }}>
            ASIC <span style={{ color:'#E8112D' }}>·</span> SoC <span style={{ color:'#FFC233' }}>·</span> UVM <span style={{ color:'#1B49E0' }}>·</span> SystemVerilog
          </p>

          <p ref={taglineRef} style={{
            fontFamily: "'Archivo',sans-serif",
            fontSize: 'clamp(15px,1.5vw,18px)', color: '#A8A8B0',
            marginBottom: '40px', maxWidth: '480px', lineHeight: 1.6,
          }}>
            Pre-silicon verification engineer building <span style={{ color:'#F2F2EE', fontWeight:600 }}>UVM environments</span>, constrained-random tests, and coverage-driven sign-off for RISC-V, AXI4 & CDC blocks.
          </p>

          <div ref={btnsRef} style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '40px' }}>
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">Download Résumé</a>
          </div>

          <div ref={socialRef} style={{ display: 'flex', gap: '12px' }}>
            {[
              { icon: <GithubIcon size={18}/>, href: 'https://github.com/Saikumar-Thota', label: 'GitHub' },
              { icon: <LinkedinIcon size={18}/>, href: 'https://www.linkedin.com/in/saikumar-thota-2504b8370/', label: 'LinkedIn' },
              { icon: <Mail size={18}/>, href: 'mailto:saikumarthota120@gmail.com', label: 'Email' },
            ].map(({ icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} style={{
                width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: '#FAFAF7', color: '#0A0A0C', borderRadius: '50%',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 0 18px rgba(232,17,45,0.5)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='none'; }}
              >{icon}</a>
            ))}
          </div>
        </div>

        {/* RIGHT — 3D chip + orbiting skill ring */}
        <div style={{ position: 'relative', height: 'clamp(360px,46vw,560px)' }} className="hero-3d">
          {/* orbiting ring */}
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            pointerEvents: 'none', zIndex: 2,
          }}>
            <div className="orbit-ring" style={{
              position: 'relative', width: 'min(420px, 80%)', aspectRatio: '1',
            }}>
              {/* ring outline */}
              <div style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                border: '1px dashed rgba(232,17,45,0.25)',
              }}/>
              {orbitSkills.map((s, i) => {
                const angle = (i / orbitSkills.length) * 360;
                return (
                  <div key={s.label} style={{
                    position: 'absolute', top: '50%', left: '50%',
                    transform: `rotate(${angle}deg) translateY(calc(min(210px, 40vw) * -1)) rotate(${-angle}deg)`,
                  }}>
                    <div style={{
                      width: '46px', height: '46px', borderRadius: '50%',
                      background: '#FAFAF7', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', fontWeight: 700,
                      color: s.color, boxShadow: `0 0 16px ${s.color}55`,
                      border: `1.5px solid ${s.color}`,
                    }}>{s.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <Canvas camera={{ position: [0, 0, 4.2], fov: 50 }} style={{ position: 'relative', zIndex: 1 }}>
            <Suspense fallback={null}>
              <ChipModel />
            </Suspense>
          </Canvas>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} style={{
        position: 'absolute', bottom: '28px', left: '50%',
        transform: 'translateX(-50%)', textAlign: 'center',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', zIndex: 1,
      }}>
        <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'10px', color:'#56565F', letterSpacing:'0.3em' }}>SCROLL</span>
        <ChevronDown size={18} color="#E8112D" style={{ animation: 'bounce 2s ease-in-out infinite' }}/>
        <style>{`
          @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(6px)} }
          @keyframes spinOrbit { to { transform: rotate(360deg); } }
          .orbit-ring { animation: spinOrbit 44s linear infinite; }
          @media (max-width: 880px) {
            .hero-grid { grid-template-columns: 1fr !important; }
            .hero-3d { order: -1; height: 340px !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
