import { useRef, useEffect } from 'react';
import { uvmLogs } from '../../data/projects';

const colors = { INFO: '#7A8FA6', PASS: '#00FF88', WARN: '#FFB347', ERROR: '#FF4560' };

export default function LogViewer() {
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, []);

  return (
    <div>
      <div ref={logRef} style={{
        background:'#080B12', border:'1px solid #1C2A3A', borderRadius:'6px',
        height:'400px', overflowY:'auto', padding:'16px 20px',
        fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', lineHeight:2,
      }}>
        {uvmLogs.map((log, i) => (
          <div key={i} style={{ color: colors[log.level] || '#7A8FA6' }}>
            <span style={{ color:'#4A5568', marginRight:'12px' }}>{String(i+1).padStart(2,'0')}</span>
            <span style={{ color: colors[log.level], marginRight:'8px' }}>[{log.level}]</span>
            <span style={{ color: log.level === 'INFO' ? '#7A8FA6' : colors[log.level] }}>{log.text}</span>
          </div>
        ))}
      </div>
      <div style={{ textAlign:'right', marginTop:'12px' }}>
        <a href="#" className="btn-secondary" style={{ padding:'8px 20px', fontSize:'12px' }}>[ Download Log ]</a>
      </div>
    </div>
  );
}
