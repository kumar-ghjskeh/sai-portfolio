import { useRef, useEffect } from 'react';
import { uvmLogs } from '../../data/projects';

const colors = { INFO: '#8A8A93', PASS: '#19C37D', WARN: '#FFC233', ERROR: '#E8112D' };

export default function LogViewer() {
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, []);

  return (
    <div>
      <div ref={logRef} style={{
        background:'#050506', border:'1px solid #232329', borderRadius:'6px',
        height:'420px', overflowY:'auto', padding:'18px 22px',
        fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', lineHeight:2,
      }}>
        {uvmLogs.map((log, i) => (
          <div key={i} style={{ color: colors[log.level] || '#8A8A93' }}>
            <span style={{ color:'#56565F', marginRight:'12px' }}>{String(i+1).padStart(2,'0')}</span>
            <span style={{ color: colors[log.level], marginRight:'8px' }}>[{log.level}]</span>
            <span style={{ color: log.level === 'INFO' ? '#8A8A93' : colors[log.level] }}>{log.text}</span>
          </div>
        ))}
      </div>
      <div style={{ textAlign:'right', marginTop:'14px' }}>
        <a href="#" className="btn-secondary" style={{ padding:'9px 20px', fontSize:'11px' }}>Download Log</a>
      </div>
    </div>
  );
}
