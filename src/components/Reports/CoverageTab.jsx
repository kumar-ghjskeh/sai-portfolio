import { coverageRows } from '../../data/projects';

export default function CoverageTab() {
  const validRows = coverageRows.filter(r => r.pass !== null && r.achieved !== 'TBD');
  const overall = validRows.length > 0
    ? Math.round(validRows.reduce((acc, r) => acc + parseFloat(r.achieved), 0) / validRows.length)
    : 0;

  const circ = 2 * Math.PI * 40;
  const dash = (overall / 100) * circ;

  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:'40px', alignItems:'start' }}>
      <div style={{ overflowX:'auto' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontFamily:"'JetBrains Mono',monospace", fontSize:'12px' }}>
          <thead>
            <tr style={{ borderBottom:'1px solid #1C2A3A' }}>
              {['Test Name','Type','Target','Achieved','Status'].map(h => (
                <th key={h} style={{ color:'#00E5FF', textAlign:'left', padding:'10px 12px', fontWeight:600, letterSpacing:'0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {coverageRows.map((row, i) => {
              const bg = row.pass === true ? 'rgba(0,255,136,0.05)'
                : row.pass === false ? 'rgba(255,69,96,0.05)'
                : 'transparent';
              return (
                <tr key={i} style={{ borderBottom:'1px solid rgba(28,42,58,0.5)', background: bg }}>
                  <td style={{ padding:'10px 12px', color:'#E8EDF3' }}>{row.test}</td>
                  <td style={{ padding:'10px 12px', color:'#7A8FA6' }}>{row.type}</td>
                  <td style={{ padding:'10px 12px', color:'#7A8FA6' }}>{row.target}</td>
                  <td style={{ padding:'10px 12px', color: row.pass === true ? '#00FF88' : row.pass === false ? '#FF4560' : '#7A8FA6' }}>{row.achieved}</td>
                  <td style={{ padding:'10px 12px' }}>
                    <span style={{
                      padding:'2px 10px', borderRadius:'3px', fontSize:'10px', fontWeight:600,
                      background: row.pass === true ? 'rgba(0,255,136,0.15)' : row.pass === false ? 'rgba(255,69,96,0.15)' : 'rgba(122,143,166,0.1)',
                      color: row.pass === true ? '#00FF88' : row.pass === false ? '#FF4560' : '#7A8FA6',
                    }}>
                      {row.pass === true ? 'PASS' : row.pass === false ? 'WARN' : 'PENDING'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ textAlign:'center', minWidth:'120px' }}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#1C2A3A" strokeWidth="8"/>
          <circle cx="50" cy="50" r="40" fill="none" stroke="#00E5FF" strokeWidth="8"
            strokeDasharray={`${dash} ${circ - dash}`} strokeDashoffset={circ * 0.25}
            strokeLinecap="round" style={{ filter:'drop-shadow(0 0 6px rgba(0,229,255,0.5))', transition:'stroke-dasharray 1s ease' }}/>
          <text x="50" y="54" textAnchor="middle" fill="#00E5FF" fontSize="18"
            fontFamily="'Roboto Mono',monospace" fontWeight="600">{overall}%</text>
        </svg>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'11px', color:'#7A8FA6', marginTop:'8px' }}>Overall</div>
      </div>
    </div>
  );
}
