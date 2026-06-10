import { FileText, ArrowUpRight } from 'lucide-react';

const ACCENTS = {
  red:  '#E8112D',
  blue: '#1B49E0',
  gold: '#FFC233',
  green:'#19C37D',
};

const GithubIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

export default function ProjectCard({ project, index, onOpenReports }) {
  const accent = ACCENTS[project.accent] || ACCENTS.red;

  return (
    <article style={{
      position: 'relative',
      background: 'linear-gradient(165deg, rgba(18,18,22,0.95), rgba(8,8,10,0.95))',
      border: '1px solid #232329', borderRadius: '6px', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      transition: 'transform 0.4s var(--ease-smooth), border-color 0.4s, box-shadow 0.4s',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.borderColor=`${accent}66`; e.currentTarget.style.boxShadow=`0 16px 50px ${accent}1f`; }}
    onMouseLeave={e => { e.currentTarget.style.transform='none'; e.currentTarget.style.borderColor='#232329'; e.currentTarget.style.boxShadow='none'; }}
    >
      {/* accent top bar */}
      <div style={{ height:'3px', background: accent }}/>

      <div style={{ padding:'26px', flex:1, display:'flex', flexDirection:'column' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'18px' }}>
          <span style={{
            fontFamily:"'JetBrains Mono',monospace", fontSize:'10px',
            color: accent, letterSpacing:'0.18em', textTransform:'uppercase',
            border:`1px solid ${accent}55`, borderRadius:'2px', padding:'4px 9px',
          }}>{project.tag}</span>
          <span style={{ fontFamily:"'Anton',sans-serif", fontSize:'34px', color:'#1A1A1F', lineHeight:1 }}>
            0{index + 1}
          </span>
        </div>

        <h3 style={{ fontFamily:"'Archivo',sans-serif", fontSize:'22px', fontWeight:800, color:'#F2F2EE', marginBottom:'12px', lineHeight:1.1 }}>{project.title}</h3>
        <p style={{ fontSize:'13.5px', color:'#8A8A93', lineHeight:1.65, marginBottom:'22px', flex:1 }}>{project.description}</p>

        {/* metrics */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'10px', marginBottom:'22px', paddingTop:'18px', borderTop:'1px solid #1A1A1F' }}>
          {[1,2,3].map((n) => (
            <div key={n}>
              <div style={{ fontFamily:"'Anton',sans-serif", fontSize:'21px', color: n===1 ? accent : '#F2F2EE', lineHeight:1 }}>{project.metrics['value'+n]}</div>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'9.5px', color:'#56565F', marginTop:'5px', letterSpacing:'0.04em', textTransform:'uppercase' }}>{project.metrics['label'+n]}</div>
            </div>
          ))}
        </div>

        {/* tools */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:'6px', marginBottom:'22px' }}>
          {project.tools.map(t => (
            <span key={t} style={{
              fontFamily:"'JetBrains Mono',monospace", fontSize:'10.5px',
              color:'#8A8A93', background:'#121216', border:'1px solid #232329',
              borderRadius:'2px', padding:'3px 9px',
            }}>{t}</span>
          ))}
        </div>

        {/* actions */}
        <div style={{ display:'flex', gap:'10px' }}>
          <button onClick={() => onOpenReports(project)} className="btn-primary" style={{ padding:'10px 16px', fontSize:'11px', flex:1, justifyContent:'center', background: accent, borderColor: accent }}>
            <FileText size={14}/> Reports
          </button>
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding:'10px 16px', fontSize:'11px', justifyContent:'center' }}>
            <GithubIcon size={14}/> Code <ArrowUpRight size={13}/>
          </a>
        </div>
      </div>
    </article>
  );
}
