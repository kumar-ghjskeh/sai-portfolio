import { useState } from 'react';
import { useScrollFadeUp } from '../../hooks/useScrollAnimation';
import CoverageTab from './CoverageTab';
import LogViewer from './LogViewer';
import WaveformTab from './WaveformTab';

const tabs = ['Coverage Reports', 'Simulation Logs', 'Waveform Snapshots'];

export default function Reports() {
  const [active, setActive] = useState(0);
  const ref = useScrollFadeUp();

  return (
    <section id="reports" ref={ref} style={{ background:'#080B12' }}>
      <div className="container">
        <span className="eyebrow">// REPORTS</span>
        <h2 className="section-heading" style={{ marginBottom:'40px' }}>Coverage & Simulation Artifacts</h2>

        <div style={{ display:'flex', gap:'4px', marginBottom:'32px', borderBottom:'1px solid #1C2A3A' }}>
          {tabs.map((t, i) => (
            <button key={t} onClick={() => setActive(i)} style={{
              background:'none', border:'none', cursor:'pointer', padding:'12px 20px',
              fontFamily:"'JetBrains Mono',monospace", fontSize:'13px',
              color: active === i ? '#E8EDF3' : '#7A8FA6',
              borderBottom: active === i ? '2px solid #00E5FF' : '2px solid transparent',
              transition:'color 0.2s, border-color 0.2s',
              marginBottom:'-1px',
            }}>{t}</button>
          ))}
        </div>

        <div style={{ transition:'opacity 0.3s', opacity:1 }}>
          {active === 0 && <CoverageTab />}
          {active === 1 && <LogViewer />}
          {active === 2 && <WaveformTab />}
        </div>
      </div>
    </section>
  );
}
