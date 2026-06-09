import { useScrollFadeUp } from '../hooks/useScrollAnimation';

const entries = [
  {
    year: 'May 2026',
    title: 'MS Electrical Engineering',
    org: 'Florida Atlantic University — Boca Raton, FL',
    type: 'education',
    bullets: [
      'Specialization: ASIC/SoC Design Verification',
      'Key coursework: VLSI Design, Digital Systems, HDL',
      'GPA: [Add yours here]',
    ],
  },
  {
    year: '2024 – 2026',
    title: 'Graduate DV Projects',
    org: 'FAU Department of Electrical Engineering',
    type: 'work',
    bullets: [
      'UVM testbenches for Async FIFO, AXI4, RISC-V',
      'Simulations on Synopsys VCS in Linux environment',
      'Coverage-driven verification with SVA assertions',
    ],
  },
  {
    year: '[Year]',
    title: 'BS [Degree]',
    org: '[University] — [City, State]',
    type: 'education',
    bullets: ['[Add your undergraduate details here]'],
  },
];

export default function Timeline() {
  const ref = useScrollFadeUp('.timeline-card', { stagger: 0.2 });

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <span className="eyebrow">// EXPERIENCE</span>
        <h2 className="section-heading" style={{ marginBottom:'64px' }}>Background</h2>

        <div style={{ position:'relative', maxWidth:'800px', margin:'0 auto' }}>
          <div style={{
            position:'absolute', left:'50%', top:0, bottom:0,
            width:'2px', background:'linear-gradient(180deg, #00E5FF, rgba(0,229,255,0.1))',
            transform:'translateX(-50%)',
            boxShadow:'0 0 12px rgba(0,229,255,0.3)',
          }}/>

          {entries.map((entry, i) => {
            const isLeft = i % 2 === 0;
            return (
              <div key={i} className="timeline-card" style={{
                display:'flex', justifyContent: isLeft ? 'flex-start' : 'flex-end',
                marginBottom:'48px', position:'relative',
              }}>
                <div style={{
                  position:'absolute', left:'50%', top:'24px',
                  width:'12px', height:'12px', borderRadius:'50%',
                  background:'#00E5FF', transform:'translateX(-50%)',
                  boxShadow:'0 0 12px rgba(0,229,255,0.7)',
                  zIndex:1,
                }}/>

                <div className="card" style={{
                  width:'44%', borderLeft:'3px solid #00E5FF',
                  [isLeft ? 'marginRight' : 'marginLeft']: '6%',
                }}>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'11px', color:'#FFB347', marginBottom:'6px' }}>{entry.year}</div>
                  <div style={{ fontFamily:"'Inter',sans-serif", fontSize:'17px', fontWeight:600, color:'#E8EDF3', marginBottom:'4px' }}>{entry.title}</div>
                  <div style={{ fontSize:'13px', color:'#7A8FA6', marginBottom:'12px' }}>{entry.org}</div>
                  <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'6px' }}>
                    {entry.bullets.map((b, j) => (
                      <li key={j} style={{ fontSize:'13px', color:'#7A8FA6', display:'flex', gap:'8px' }}>
                        <span style={{ color:'#00E5FF', flexShrink:0 }}>▸</span> {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
