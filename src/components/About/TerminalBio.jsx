import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const lines = [
  { prompt: true, text: '> whoami' },
  { text: '  Sai Kumar Thota — MS EE, Florida Atlantic University (May 2026)' },
  { text: '  Design Verification Engineer · Boca Raton, FL' },
  { prompt: true, text: '> cat focus.txt' },
  { text: '  Pre-silicon verification · UVM testbenches · SVA' },
  { text: '  Constrained-random + directed testing · Coverage closure' },
  { text: '  RISC-V CPU · AXI4 IP · CDC / Async FIFO' },
  { prompt: true, text: '> cat tools.txt' },
  { text: '  Synopsys VCS · Siemens QuestaSim · GTKWave · Verdi' },
  { text: '  SystemVerilog · Verilog · C/C++ · Python · TCL · Git · Linux' },
  { prompt: true, text: '> echo $goal' },
  { text: '  "Land a DV Engineer role at a top semiconductor company' },
  { text: '   and tape out silicon I helped verify."' },
];

export default function TerminalBio() {
  const containerRef = useRef(null);
  const linesRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(linesRef.current,
        { opacity: 0, y: 6 },
        {
          opacity: 1, y: 0, stagger: 0.1, duration: 0.3,
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%', once: true },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{
      background: 'linear-gradient(160deg, #0A0A0C, #050506)',
      border: '1px solid #232329', borderRadius: '6px', overflow: 'hidden',
      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    }}>
      <div style={{
        padding: '11px 16px', background: '#121216',
        borderBottom: '1px solid #232329', display: 'flex',
        alignItems: 'center', gap: '8px',
      }}>
        {['#E8112D','#FFC233','#19C37D'].map((c) => (
          <span key={c} style={{ width:'11px', height:'11px', borderRadius:'50%', background:c, display:'block' }}/>
        ))}
        <span style={{
          fontFamily:"'JetBrains Mono',monospace", fontSize:'12px',
          color:'#8A8A93', marginLeft:'12px',
        }}>sai@fau:~/portfolio $</span>
      </div>

      <div style={{ padding: '22px 24px' }}>
        {lines.map((line, i) => (
          <div
            key={i}
            ref={el => linesRef.current[i] = el}
            style={{
              fontFamily:"'JetBrains Mono',monospace", fontSize:'13px',
              lineHeight: '1.85',
              color: line.prompt ? '#E8112D' : '#8A8A93',
              marginTop: line.prompt && i > 0 ? '12px' : 0,
            }}
          >{line.text}</div>
        ))}
        <span style={{
          display:'inline-block', width:'8px', height:'14px',
          background:'#E8112D', marginTop:'4px',
          animation:'blink 1s step-end infinite',
        }}/>
        <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
      </div>
    </div>
  );
}
