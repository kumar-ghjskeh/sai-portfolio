import { coverageRows } from '../../data/projects';

export default function CoverageTab() {
  const validRows = coverageRows.filter(r => r.pass !== null && r.achieved !== 'TBD');
  const overall = validRows.length > 0
    ? Math.round(validRows.reduce((acc, r) => acc + parseFloat(r.achieved), 0) / validRows.length)
    : 0;

  const circ = 2 * Math.PI * 40;
  const dash = (overall / 100) * circ;

  return (
    <div style={{ display:'grid', gridTemplateColumns:'1fr auto', gap:'40px', alignItems:'start' }} className="cov-grid">
      <div style={{ overflowX:'auto' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontFamily:"'JetBrains Mono',monospace", fontSize:'12px' }}>
          <thead>
            <tr style={{ borderBottom:'1px solid #232329' }}>
              {['Test Name','Type','Target','Achieved','Status'].map(h => (
                <th key={h} style={{ color:'#E8112D', textAlign:'left', padding:'12px', fontWeight:600, letterSpacing:'0.06em', textTransform:'uppercase' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {coverageRows.map((row, i) => {
              const bg = row.pass === true ? 'rgba(25,195,125,0.05)'
                : row.pass === false ? 'rgba(232,17,45,0.05)'
                : 'transparent';
              return (
                <tr key={i} style={{ borderBottom:'1px solid rgba(35,35,41,0.6)', background: bg }}>
                  <td style={{ padding:'12px', color:'#F2F2EE' }}>{row.test}</td>
                  <td style={{ padding:'12px', color:'#8A8A93' }}>{row.type}</td>
                  <td style={{ padding:'12px', color:'#8A8A93' }}>{row.target}</td>
                  <td style={{ padding:'12px', color: row.pass === true ? '#19C37D' : row.pass === false ? '#E8112D' : '#8A8A93' }}>{row.achieved}</td>
                  <td style={{ padding:'12px' }}>
                    <span style={{
                      padding:'3px 11px', borderRadius:'2px', fontSize:'10px', fontWeight:600, letterSpacing:'0.05em',
                      background: row.pass === true ? 'rgba(25,195,125,0.14)' : row.pass === false ? 'rgba(232,17,45,0.14)' : 'rgba(138,138,147,0.1)',
                      color: row.pass === true ? '#19C37D' : row.pass === false ? '#E8112D' : '#8A8A93',
                    }}>
                      {row.pass === true ? 'PASS' : row.pass === false ? 'BELOW' : 'PENDING'}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ textAlign:'center', minWidth:'140px' }}>
        <svg width="120" height="120" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#232329" strokeWidth="7"/>
          <circle cx="50" cy="50" r="40" fill="none" stroke="#19C37D" strokeWidth="7"
            strokeDasharray={`${dash} ${circ - dash}`} strokeDashoffset={circ * 0.25}
            strokeLinecap="round" style={{ filter:'drop-shadow(0 0 6px rgba(25,195,125,0.5))', transition:'stroke-dasharray 1s ease' }}/>
          <text x="50" y="54" textAnchor="middle" fill="#F2F2EE" fontSize="18"
            fontFamily="'Anton',sans-serif">{overall}%</text>
        </svg>
        <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'11px', color:'#8A8A93', marginTop:'8px', letterSpacing:'0.08em' }}>OVERALL</div>
      </div>
      <style>{`@media (max-width: 760px){ .cov-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
