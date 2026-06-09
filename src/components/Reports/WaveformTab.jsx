function WaveformSVG({ signals }) {
  const h = 24, pad = 8, labelW = 60;
  const totalH = signals.length * (h + pad) + pad;

  return (
    <svg width="100%" height={totalH} viewBox={`0 0 600 ${totalH}`} style={{ fontFamily:"'JetBrains Mono',monospace" }}>
      {signals.map((sig, si) => {
        const y = pad + si * (h + pad);
        return (
          <g key={sig.name}>
            <text x="0" y={y + h/2 + 4} fontSize="11" fill="#7A8FA6">{sig.name}</text>
            {sig.values.map((v, i) => {
              const x = labelW + i * 40;
              const high = v === 1;
              return (
                <g key={i}>
                  <line x1={x} y1={high ? y : y + h} x2={x + 38} y2={high ? y : y + h}
                    stroke="#00E5FF" strokeWidth="1.5"/>
                  {i < sig.values.length - 1 && sig.values[i] !== sig.values[i+1] && (
                    <line x1={x + 38} y1={y} x2={x + 38} y2={y + h}
                      stroke="#00E5FF" strokeWidth="1.5"/>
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
  { name: 'clk',   values: [1,0,1,0,1,0,1,0,1,0,1,0] },
  { name: 'wr_en', values: [0,1,1,1,1,0,0,0,0,0,0,0] },
  { name: 'rd_en', values: [0,0,0,0,1,1,1,1,0,0,0,0] },
  { name: 'full',  values: [0,0,0,0,1,1,0,0,0,0,0,0] },
  { name: 'empty', values: [1,1,0,0,0,0,0,1,1,1,1,1] },
];

export default function WaveformTab() {
  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'24px' }}>
      {[
        { title: 'Async FIFO — Write/Read Cycle', desc: 'Write burst followed by drain, full and empty flag transitions', signals: fifoSignals },
        { title: 'AXI4 Write Burst (INCR)', desc: 'AWVALID/AWREADY handshake, WDATA burst, BRESP completion', signals: fifoSignals },
      ].map((wf) => (
        <div key={wf.title} className="card">
          <h4 style={{ fontFamily:"'Inter',sans-serif", fontSize:'14px', color:'#E8EDF3', marginBottom:'6px' }}>{wf.title}</h4>
          <p style={{ fontSize:'12px', color:'#7A8FA6', marginBottom:'16px', fontFamily:"'JetBrains Mono',monospace" }}>{wf.desc}</p>
          <div style={{ background:'#080B12', borderRadius:'4px', padding:'12px', overflowX:'auto' }}>
            <WaveformSVG signals={wf.signals}/>
          </div>
          <div style={{ marginTop:'12px', textAlign:'right' }}>
            <a href="#" style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'11px', color:'#00E5FF' }}>[ View Full Report ]</a>
          </div>
        </div>
      ))}
    </div>
  );
}
