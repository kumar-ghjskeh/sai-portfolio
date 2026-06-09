import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TerminalBio from './TerminalBio';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { num: '93%', label: 'Functional Coverage', sub: 'Async FIFO' },
  { num: '94%', label: 'Functional Coverage', sub: 'AXI4 Interconnect' },
  { num: '35+', label: 'SVA Assertions', sub: 'RISC-V CPU' },
];

const skills = [
  { name: 'SystemVerilog', pct: 85 },
  { name: 'UVM', pct: 80 },
  { name: 'VCS / Verdi', pct: 75 },
  { name: 'AXI4 Protocol', pct: 90 },
  { name: 'Python / Tcl', pct: 65 },
];

export default function About() {
  const sectionRef = useRef(null);
  const barsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      barsRef.current.forEach((bar, i) => {
        gsap.fromTo(bar,
          { width: '0%' },
          {
            width: skills[i].pct + '%',
            duration: 1, ease: 'power2.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
            delay: i * 0.1,
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef}>
      <div className="container">
        <span className="eyebrow">// ABOUT</span>
        <h2 className="section-heading" style={{ marginBottom: '48px' }}>The Engineer</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
          <TerminalBio />

          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
              {stats.map((s) => (
                <div key={s.sub} className="card" style={{ borderLeft: '4px solid #00E5FF', padding: '16px 20px' }}>
                  <div style={{ fontFamily:"'Roboto Mono',monospace", fontSize:'clamp(28px,4vw,40px)', color:'#00E5FF', fontWeight:600 }}>{s.num}</div>
                  <div style={{ fontSize:'13px', color:'#E8EDF3', marginTop:'2px' }}>{s.label}</div>
                  <div style={{ fontSize:'11px', color:'#FFB347', fontFamily:"'JetBrains Mono',monospace", marginTop:'2px' }}>{s.sub}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {skills.map((sk, i) => (
                <div key={sk.name}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'6px' }}>
                    <span style={{ fontFamily:"'Inter',sans-serif", fontSize:'13px', color:'#E8EDF3' }}>{sk.name}</span>
                    <span style={{ fontFamily:"'Roboto Mono',monospace", fontSize:'12px', color:'#00E5FF' }}>{sk.pct}%</span>
                  </div>
                  <div style={{ height:'3px', background:'#1C2A3A', borderRadius:'2px', overflow:'hidden' }}>
                    <div ref={el => barsRef.current[i] = el} style={{
                      height:'100%', background:'linear-gradient(90deg, #00E5FF, rgba(0,229,255,0.4))',
                      borderRadius:'2px', width:'0%',
                      boxShadow:'0 0 8px rgba(0,229,255,0.4)',
                    }}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
