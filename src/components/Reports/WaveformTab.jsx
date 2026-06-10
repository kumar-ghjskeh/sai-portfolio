function WaveformSVG({ signals }) {
  const h = 24, pad = 8, labelW = 64;
  const totalH = signals.length * (h + pad) + pad;

  return (
    <svg width="100%" height={totalH} viewBox={`0 0 600 ${totalH}`} style={{ fontFamily:"'JetBrains Mono',monospace" }}>
      {signals.map((sig, si) => {
        const y = pad + si * (h + pad);
        return (
          <g key={sig.name}>
            <text x="0" y={y + h/2 + 4} fontSize="11" fill="#8A8A93">{sig.name}</text>
            {sig.values.map((v, i) => {
              const x = labelW + i * 40;
              const high = v === 1;
              return (
                <g key={i}>
                  <line x1={x} y1={high ? y : y + h} x2={x + 38} y2={high ? y : y + h}
                    stroke={sig.color} strokeWidth="1.6"/>
                  {i < sig.values.length - 1 && sig.values[i] !== sig.values[i+1] && (
                    <line x1={x + 38} y1={y} x2={x + 38} y2={y + h}
                      stroke={sig.color} strokeWidth="1.6"/>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

const fifoSignals = [
  { name: 'wr_clk', color:'#E8112D', values: [1,0,1,0,1,0,1,0,1,0,1,0] },
  { name: 'wr_en',  color:'#FFC233', values: [0,1,1,1,1,0,0,0,0,0,0,0] },
  { name: 'rd_en',  color:'#1B49E0', values: [0,0,0,0,1,1,1,1,0,0,0,0] },
  { name: 'full',   color:'#19C37D', values: [0,0,0,0,1,1,0,0,0,0,0,0] },
  { name: 'empty',  color:'#8A8A93', values: [1,1,0,0,0,0,0,1,1,1,1,1] },
];

const axiSignals = [
  { name: 'AWVALID', color:'#E8112D', values: [0,1,1,0,0,0,0,0,0,0,0,0] },
  { name: 'AWREADY', color:'#FFC233', values: [0,0,1,0,0,0,0,0,0,0,0,0] },
  { name: 'WVALID',  color:'#1B49E0', values: [0,0,0,1,1,1,1,0,0,0,0,0] },
  { name: 'BVALID',  color:'#19C37D', values: [0,0,0,0,0,0,0,1,1,0,0,0] },
  { name: 'BRESP',   color:'#8A8A93', values: [0,0,0,0,0,0,0,1,1,0,0,0] },
];

export default function WaveformTab() {
  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'24px' }} className="wave-grid">
      {[
        { title: 'Async FIFO — Write/Read Cycle', desc: 'Write burst → drain, full & empty flag transitions across clock domains', signals: fifoSignals },
        { title: 'AXI4 Write Burst (INCR)', desc: 'AWVALID/AWREADY handshake, WDATA burst, BRESP completion', signals: axiSignals },
      ].map((wf) => (
        <div key={wf.title} className="card">
          <h4 style={{ fontFamily:"'Archivo',sans-serif", fontSize:'15px', fontWeight:700, color:'#F2F2EE', marginBottom:'6px' }}>{wf.title}</h4>
          <p style={{ fontSize:'12px', color:'#8A8A93', marginBottom:'18px', fontFamily:"'JetBrains Mono',monospace", lineHeight:1.5 }}>{wf.desc}</p>
          <div style={{ background:'#050506', borderRadius:'4px', padding:'14px', overflowX:'auto', border:'1px solid #1A1A1F' }}>
            <WaveformSVG signals={wf.signals}/>
          </div>
        </div>
      ))}
      <style>{`@media (max-width: 760px){ .wave-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
