import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Preloader({ onComplete }) {
  const wrapperRef = useRef(null);
  const textRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const text = '> COMPILING TESTBENCH... SIGN-OFF COMPLETE';
    let i = 0;
    const el = textRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(wrapperRef.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete,
        });
      },
    });

    tl.to(barRef.current, { width: '100%', duration: 2.4, ease: 'power1.inOut' });

    const typeInterval = setInterval(() => {
      if (i < text.length) {
        el.textContent += text[i];
        i++;
      } else {
        clearInterval(typeInterval);
      }
    }, 48);

    // Failsafe — guarantee the site reveals even if the animation stalls
    const failsafe = setTimeout(() => { onComplete && onComplete(); }, 5000);

    return () => { clearInterval(typeInterval); clearTimeout(failsafe); };
  }, [onComplete]);

  return (
    <div
      ref={wrapperRef}
      style={{
        position: 'fixed', inset: 0, background: '#050506',
        zIndex: 9999, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        clipPath: 'inset(0% 0% 0% 0%)',
      }}
    >
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ marginBottom: '36px' }}>
        <style>{`
          .chip-path { stroke-dasharray: 600; stroke-dashoffset: 600; animation: drawChip 1.6s ease forwards; }
          @keyframes drawChip { to { stroke-dashoffset: 0; } }
        `}</style>
        <rect className="chip-path" x="25" y="25" width="70" height="70" rx="3" stroke="#E8112D" strokeWidth="1.5"/>
        <rect className="chip-path" x="38" y="38" width="44" height="44" rx="2" stroke="#FFC233" strokeWidth="1" style={{animationDelay:'0.3s'}}/>
        <rect className="chip-path" x="52" y="52" width="16" height="16" stroke="#1B49E0" strokeWidth="1.5" style={{animationDelay:'0.6s'}}/>
        {[40,60,80].map((x,i)=>(<line key={'t'+x} className="chip-path" x1={x} y1="10" x2={x} y2="25" stroke="#E8112D" strokeWidth="1.5" style={{animationDelay:`${0.5+i*0.1}s`}}/>))}
        {[40,60,80].map((x,i)=>(<line key={'b'+x} className="chip-path" x1={x} y1="95" x2={x} y2="110" stroke="#E8112D" strokeWidth="1.5" style={{animationDelay:`${0.5+i*0.1}s`}}/>))}
        {[40,60,80].map((y,i)=>(<line key={'l'+y} className="chip-path" x1="10" y1={y} x2="25" y2={y} stroke="#FFC233" strokeWidth="1.5" style={{animationDelay:`${0.7+i*0.1}s`}}/>))}
        {[40,60,80].map((y,i)=>(<line key={'r'+y} className="chip-path" x1="95" y1={y} x2="110" y2={y} stroke="#FFC233" strokeWidth="1.5" style={{animationDelay:`${0.7+i*0.1}s`}}/>))}
      </svg>

      <div
        ref={textRef}
        style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '13px',
          color: '#E8112D', letterSpacing: '0.06em',
          marginBottom: '40px', minHeight: '24px',
        }}
      />

      <div style={{ width: '220px', height: '2px', background: 'rgba(232,17,45,0.18)', position: 'relative' }}>
        <div ref={barRef} style={{
          position: 'absolute', top: 0, left: 0, height: '100%',
          background: 'linear-gradient(90deg, #E8112D, #FFC233)', width: '0%',
          boxShadow: '0 0 10px rgba(232,17,45,0.8)',
        }}/>
      </div>
    </div>
  );
}
