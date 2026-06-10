import { useScrollFadeUp } from '../hooks/useScrollAnimation';

const entries = [
  {
    year: 'Aug 2024 – May 2026',
    title: 'M.S. Electrical Engineering',
    org: 'Florida Atlantic University — Boca Raton, FL',
    color: '#E8112D',
    bullets: [
      'Specialization: ASIC/SoC Design Verification & RTL Design',
      'Coursework: VLSI Design, Computer Architecture, Digital Systems, HDL',
      'Pre-silicon verification flows, CPU architecture, protocol behavior',
    ],
  },
  {
    year: '2024 – 2026',
    title: 'Graduate DV Project Work',
    org: 'FAU — Electrical Engineering',
    color: '#1B49E0',
    bullets: [
      'UVM verification: RISC-V CPU (84.6%), AXI4 IP (87.3%), Async FIFO (89.4%)',
      '54+ SVA checks · 246+ regression runs on Synopsys VCS / Linux',
      'Coverage-driven sign-off, waveform debug, C/C++ reference models',
    ],
  },
  {
    year: '2020 – 2024',
    title: 'B.Tech, Electrical & Electronics Engineering',
    org: 'KKR & KSR Institute of Technology and Sciences',
    color: '#FFC233',
    bullets: [
      'Foundation in digital logic, circuits, and embedded systems',
      'Built early interest in HDL, FPGA, and hardware design',
    ],
  },
];

export default function Timeline() {
  const ref = useScrollFadeUp('.timeline-card', { stagger: 0.18 });

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <span className="eyebrow">Trajectory</span>
        <h2 className="section-heading" style={{ marginBottom:'64px' }}>Experience</h2>

        <div style={{ position:'relative', maxWidth:'820px', margin:'0 auto' }}>
          <div style={{
            position:'absolute', left:'50%', top:0, bottom:0,
            width:'2px', background:'linear-gradient(180deg, #E8112D, #1B49E0, rgba(255,194,51,0.2))',
            transform:'translateX(-50%)',
            boxShadow:'0 0 12px rgba(232,17,45,0.3)',
          }} className="tl-spine"/>

          {entries.map((entry, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div key={i} className="timeline-card tl-row" style={{
                display:'flex', justifyContent: isLeft ? 'flex-start' : 'flex-end',
                marginBottom:'48px', position:'relative',
              }}>
                <div className="tl-dot" style={{
                  position:'absolute', left:'50%', top:'24px',
                  width:'13px', height:'13px', borderRadius:'50%',
                  background: entry.color, transform:'translateX(-50%)',
                  boxShadow:`0 0 14px ${entry.color}`,
                  zIndex:1,
                }}/>

                <div className="card tl-card" style={{
                  width:'45%', borderLeft:`3px solid ${entry.color}`,
                  [isLeft ? 'marginRight' : 'marginLeft']: '5%',
                }}>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'11px', color: entry.color, marginBottom:'8px', letterSpacing:'0.05em' }}>{entry.year}</div>
                  <div style={{ fontFamily:"'Archivo',sans-serif", fontSize:'18px', fontWeight:700, color:'#F2F2EE', marginBottom:'4px', lineHeight:1.2 }}>{entry.title}</div>
                  <div style={{ fontSize:'13px', color:'#8A8A93', marginBottom:'14px' }}>{entry.org}</div>
                  <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'7px' }}>
                    {entry.bullets.map((b, j) => (
                      <li key={j} style={{ fontSize:'12.5px', color:'#8A8A93', display:'flex', gap:'9px', lineHeight:1.5 }}>
                        <span style={{ color: entry.color, flexShrink:0 }}>▸</span> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        @media (max-width: 720px){
          .tl-spine { left: 8px !important; }
          .tl-row { justify-content: flex-start !important; }
          .tl-dot { left: 8px !important; }
          .tl-card { width: calc(100% - 36px) !important; margin-left: 36px !important; margin-right: 0 !important; }
        }
      `}</style>
    </section>
  );
}
