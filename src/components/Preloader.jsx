import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Preloader({ onComplete }) {
  const wrapperRef = useRef(null);
  const textRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const text = '> INITIALIZING PORTFOLIO... DONE';
    let i = 0;
    const el = textRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(wrapperRef.current, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete,
        });
      },
    });

    tl.to(barRef.current, { width: '100%', duration: 2.5, ease: 'power1.inOut' });

    const typeInterval = setInterval(() => {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
      } else {
        clearInterval(typeInterval);
      }
    }, 60);

    return () => clearInterval(typeInterval);
  }, [onComplete]);

  return (
    <div
      ref={wrapperRef}
      style={{
        position: 'fixed', inset: 0, background: '#080B12',
        zIndex: 9999, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        clipPath: 'inset(0% 0% 0% 0%)',
      }}
    >
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ marginBottom: '32px' }}>
        <style>{`
          .chip-path {
            stroke-dasharray: 600;
            stroke-dashoffset: 600;
            animation: drawChip 1.5s ease forwards;
          }
          @keyframes drawChip {
            to { stroke-dashoffset: 0; }
          }
        `}</style>
        <rect className="chip-path" x="25" y="25" width="70" height="70" rx="4"
          stroke="#00E5FF" strokeWidth="1.5"/>
        <rect className="chip-path" x="35" y="35" width="50" height="50" rx="2"
          stroke="#00E5FF" strokeWidth="1" style={{animationDelay:'0.3s'}}/>
        <line className="chip-path" x1="60" y1="10" x2="60" y2="25" stroke="#00E5FF"
          strokeWidth="1.5" style={{animationDelay:'0.5s'}}/>
        <line className="chip-path" x1="40" y1="10" x2="40" y2="25" stroke="#00E5FF"
          strokeWidth="1.5" style={{animationDelay:'0.6s'}}/>
        <line className="chip-path" x1="80" y1="10" x2="80" y2="25" stroke="#00E5FF"
          strokeWidth="1.5" style={{animationDelay:'0.7s'}}/>
        <line className="chip-path" x1="60" y1="95" x2="60" y2="110" stroke="#00E5FF"
          strokeWidth="1.5" style={{animationDelay:'0.5s'}}/>
        <line className="chip-path" x1="40" y1="95" x2="40" y2="110" stroke="#00E5FF"
          strokeWidth="1.5" style={{animationDelay:'0.6s'}}/>
        <line className="chip-path" x1="80" y1="95" x2="80" y2="110" stroke="#00E5FF"
          strokeWidth="1.5" style={{animationDelay:'0.7s'}}/>
        <line className="chip-path" x1="10" y1="60" x2="25" y2="60" stroke="#00E5FF"
          strokeWidth="1.5" style={{animationDelay:'0.8s'}}/>
        <line className="chip-path" x1="95" y1="60" x2="110" y2="60" stroke="#00E5FF"
          strokeWidth="1.5" style={{animationDelay:'0.8s'}}/>
        <line className="chip-path" x1="45" y1="50" x2="75" y2="50" stroke="#00E5FF"
          strokeWidth="1" style={{animationDelay:'1s'}}/>
        <line className="chip-path" x1="45" y1="60" x2="75" y2="60" stroke="#00E5FF"
          strokeWidth="1" style={{animationDelay:'1.1s'}}/>
        <line className="chip-path" x1="45" y1="70" x2="75" y2="70" stroke="#00E5FF"
          strokeWidth="1" style={{animationDelay:'1.2s'}}/>
      </svg>

      <div
        ref={textRef}
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '14px',
          color: '#00E5FF',
          letterSpacing: '0.05em',
          marginBottom: '48px',
          minHeight: '24px',
        }}
      />

      <div style={{ width: '200px', height: '1px', background: 'rgba(0,229,255,0.2)', position: 'relative' }}>
        <div
          ref={barRef}
          style={{
            position: 'absolute', top: 0, left: 0, height: '100%',
            background: '#00E5FF', width: '0%',
            boxShadow: '0 0 8px rgba(0,229,255,0.8)',
          }}
        />
      </div>
    </div>
  );
}
