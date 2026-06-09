import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const lines = [
  { prompt: true, text: '> whoami' },
  { text: '  Sai Thota — MS EE, Florida Atlantic University (May 2026)' },
  { text: '  Specialization: ASIC/SoC Design Verification' },
  { prompt: true, text: '> cat interests.txt' },
  { text: '  UVM Testbenches · SystemVerilog Assertions' },
  { text: '  AXI4 Protocol Verification · CDC Analysis' },
  { text: '  RISC-V CPU Verification · Constrained Random' },
  { prompt: true, text: '> cat tools.txt' },
  { text: '  Synopsys VCS · Verdi · Xcelium · QuestaSim' },
  { text: '  SystemVerilog · UVM · Python · Tcl' },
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
          opacity: 1, y: 0, stagger: 0.12, duration: 0.3,
          scrollTrigger: { trigger: containerRef.current, start: 'top 80%', once: true },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{
      background: '#0D1117', border: '1px solid #1C2A3A',
      borderRadius: '8px', overflow: 'hidden',
    }}>
      <div style={{
        padding: '10px 16px', background: '#131B2E',
        borderBottom: '1px solid #1C2A3A', display: 'flex',
        alignItems: 'center', gap: '8px',
      }}>
        {['#FF5F56','#FFBD2E','#27C93F'].map((c) => (
          <span key={c} style={{ width:'12px', height:'12px', borderRadius:'50%', background:c, display:'block' }}/>
        ))}
        <span style={{
          fontFamily:"'JetBrains Mono',monospace", fontSize:'12px',
          color:'#7A8FA6', marginLeft:'12px',
        }}>sai@fau:~/portfolio $</span>
      </div>

      <div style={{ padding: '20px 24px' }}>
        {lines.map((line, i) => (
          <div
            key={i}
            ref={el => linesRef.current[i] = el}
            style={{
              fontFamily:"'JetBrains Mono',monospace", fontSize:'13px',
              lineHeight: '1.8',
              color: line.prompt ? '#00E5FF' : '#7A8FA6',
              marginBottom: line.prompt && i > 0 ? '4px' : 0,
              marginTop: line.prompt && i > 0 ? '12px' : 0,
            }}
          >{line.text}</div>
        ))}
        <span style={{
          display:'inline-block', width:'8px', height:'14px',
          background:'#00E5FF', marginTop:'4px',
          animation:'blink 1s step-end infinite',
        }}/>
        <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
      </div>
    </div>
  );
}
