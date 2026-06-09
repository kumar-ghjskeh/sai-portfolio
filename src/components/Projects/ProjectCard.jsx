import { useState } from 'react';
import { FileText } from 'lucide-react';

const GithubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

function DonutChart({ pct }) {
  if (!pct) return <div style={{ color:'#7A8FA6', fontSize:'12px', fontFamily:"'JetBrains Mono',monospace" }}>Coverage TBD</div>;
  const r = 28, circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width="72" height="72" viewBox="0 0 72 72">
      <circle cx="36" cy="36" r={r} fill="none" stroke="#1C2A3A" strokeWidth="6"/>
      <circle cx="36" cy="36" r={r} fill="none" stroke="#00E5FF" strokeWidth="6"
        strokeDasharray={`${dash} ${circ - dash}`} strokeDashoffset={circ * 0.25}
        strokeLinecap="round" style={{ filter:'drop-shadow(0 0 4px rgba(0,229,255,0.6))' }}/>
      <text x="36" y="40" textAnchor="middle" fill="#00E5FF" fontSize="13"
        fontFamily="'Roboto Mono',monospace" fontWeight="600">{pct}%</text>
    </svg>
  );
}

export default function ProjectCard({ project }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      style={{ width: '100%', height: '260px', perspective: '1000px', cursor: 'pointer' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div style={{
        width:'100%', height:'100%', position:'relative',
        transformStyle:'preserve-3d',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        transition: 'transform 0.6s cubic-bezier(0.4,0,0.2,1)',
      }}>
        {/* FRONT */}
        <div style={{
          position:'absolute', inset:0, backfaceVisibility:'hidden',
          background:'#0D1117', border:'1px solid #1C2A3A', borderRadius:'8px',
          overflow:'hidden', display:'flex', flexDirection:'column',
        }}>
          <div style={{ height:'4px', background: project.tagColor }}/>
          <div style={{ padding:'20px', flex:1, display:'flex', flexDirection:'column' }}>
            <span style={{
              fontFamily:"'JetBrains Mono',monospace", fontSize:'10px',
              color: project.tagColor, letterSpacing:'0.15em', marginBottom:'10px',
            }}>{project.tag}</span>
            <h3 style={{ fontFamily:"'Inter',sans-serif", fontSize:'18px', fontWeight:600, color:'#E8EDF3', marginBottom:'8px' }}>{project.title}</h3>
            <p style={{ fontSize:'13px', color:'#7A8FA6', flex:1, lineHeight:1.6 }}>{project.description}</p>
            <div style={{ display:'flex', gap:'12px', marginTop:'16px', flexWrap:'wrap' }}>
              {[
                { label: project.metrics.label1, value: project.metrics.value1 },
                { label: project.metrics.label2, value: project.metrics.value2 },
                { label: project.metrics.label3, value: project.metrics.value3 },
              ].map((m, i) => (
                <div key={i} style={{ fontFamily:"'Roboto Mono',monospace", fontSize:'12px' }}>
                  <span style={{ color:'#7A8FA6' }}>{m.label}: </span>
                  <span style={{ color:'#FFB347' }}>{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BACK */}
        <div style={{
          position:'absolute', inset:0, backfaceVisibility:'hidden',
          transform:'rotateY(180deg)',
          background:'linear-gradient(135deg, #0D1117, #131B2E)',
          border:'1px solid rgba(0,229,255,0.2)', borderRadius:'8px',
          padding:'20px', display:'flex', flexDirection:'column', justifyContent:'space-between',
        }}>
          <div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'8px', marginBottom:'16px' }}>
              {project.tools.map(t => (
                <span key={t} style={{
                  fontFamily:"'JetBrains Mono',monospace", fontSize:'11px',
                  color:'#00E5FF', border:'1px solid rgba(0,229,255,0.3)',
                  borderRadius:'4px', padding:'3px 10px',
                }}>{t}</span>
              ))}
            </div>
            <DonutChart pct={project.coverageNum} />
          </div>
          <div style={{ display:'flex', gap:'12px' }}>
            <a href={project.github} className="btn-secondary" style={{ padding:'8px 16px', fontSize:'12px', flex:1, justifyContent:'center' }}>
              <GithubIcon /> GitHub
            </a>
            <a href={project.report} className="btn-primary" style={{ padding:'8px 16px', fontSize:'12px', flex:1, justifyContent:'center' }}>
              <FileText size={14}/> Report
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
