import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TerminalBio from './TerminalBio';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { num: '84.6%', label: 'Functional Coverage', sub: 'RISC-V CPU', color: '#E8112D' },
  { num: '87.3%', label: 'Functional Coverage', sub: 'AXI4 IP',    color: '#1B49E0' },
  { num: '89.4%', label: 'Functional Coverage', sub: 'Async FIFO', color: '#FFC233' },
];

const skills = [
  { name: 'SystemVerilog / Verilog', pct: 90, color: '#E8112D' },
  { name: 'UVM Methodology',         pct: 85, color: '#1B49E0' },
  { name: 'SVA / Assertions',        pct: 82, color: '#FFC233' },
  { name: 'VCS / QuestaSim',         pct: 80, color: '#19C37D' },
  { name: 'C/C++ · Python · TCL',    pct: 72, color: '#E8112D' },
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
            duration: 1.1, ease: 'power2.out',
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
        <span className="eyebrow">About</span>
        <h2 className="section-heading" style={{ marginBottom: '54px' }}>The Engineer</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }} className="about-grid">
          <TerminalBio />

          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
              {stats.map((s) => (
                <div key={s.sub} className="card" style={{ borderLeft: `3px solid ${s.color}`, padding: '18px 22px' }}>
                  <div style={{ fontFamily:"'Anton',sans-serif", fontSize:'clamp(30px,4vw,44px)', color: s.color, lineHeight: 1 }}>{s.num}</div>
                  <div style={{ fontSize:'13px', color:'#F2F2EE', marginTop:'4px', fontFamily:"'Archivo',sans-serif" }}>{s.label}</div>
                  <div style={{ fontSize:'11px', color:'#8A8A93', fontFamily:"'JetBrains Mono',monospace", marginTop:'2px', letterSpacing:'0.05em' }}>{s.sub}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {skills.map((sk, i) => (
                <div key={sk.name}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'7px' }}>
                    <span style={{ fontFamily:"'Archivo',sans-serif", fontSize:'13px', color:'#F2F2EE' }}>{sk.name}</span>
                    <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color: sk.color }}>{sk.pct}%</span>
                  </div>
                  <div style={{ height:'3px', background:'#232329', borderRadius:'2px', overflow:'hidden' }}>
                    <div ref={el => barsRef.current[i] = el} style={{
                      height:'100%', background:`linear-gradient(90deg, ${sk.color}, ${sk.color}66)`,
                      borderRadius:'2px', width:'0%',
                      boxShadow:`0 0 8px ${sk.color}66`,
                    }}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 880px){ .about-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}
