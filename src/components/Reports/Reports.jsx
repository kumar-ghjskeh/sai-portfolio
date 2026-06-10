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
    <section id="reports" ref={ref} style={{ background:'#050506' }}>
      <div className="container">
        <span className="eyebrow">Sign-Off Artifacts</span>
        <h2 className="section-heading" style={{ marginBottom:'44px' }}>Reports</h2>

        <div style={{ display:'flex', gap:'4px', marginBottom:'34px', borderBottom:'1px solid #232329', flexWrap:'wrap' }}>
          {tabs.map((t, i) => (
            <button key={t} onClick={() => setActive(i)} style={{
              background:'none', border:'none', cursor:'pointer', padding:'13px 22px',
              fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', letterSpacing:'0.04em', textTransform:'uppercase',
              color: active === i ? '#F2F2EE' : '#8A8A93',
              borderBottom: active === i ? '2px solid #E8112D' : '2px solid transparent',
              transition:'color 0.2s, border-color 0.2s',
              marginBottom:'-1px',
            }}>{t}</button>
          ))}
        </div>

        <div>
          {active === 0 && <CoverageTab />}
          {active === 1 && <LogViewer />}
          {active === 2 && <WaveformTab />}
        </div>
      </div>
    </section>
  );
}
