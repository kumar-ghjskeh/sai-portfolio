import { useState, useEffect } from 'react';
import { X, ImageOff, ChevronLeft, ChevronRight, FolderOpen } from 'lucide-react';

const ACCENTS = { red:'#E8112D', blue:'#1B49E0', gold:'#FFC233', green:'#19C37D' };

export default function ReportLightbox({ project, onClose }) {
  const [idx, setIdx] = useState(0);
  const accent = ACCENTS[project?.accent] || ACCENTS.red;
  const reports = project?.reports || [];
  const hasReports = reports.length > 0;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasReports) setIdx(i => (i + 1) % reports.length);
      if (e.key === 'ArrowLeft' && hasReports) setIdx(i => (i - 1 + reports.length) % reports.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [hasReports, reports.length, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position:'fixed', inset:0, zIndex:2000,
        background:'rgba(5,5,6,0.92)', backdropFilter:'blur(8px)',
        display:'flex', alignItems:'center', justifyContent:'center', padding:'clamp(16px,4vw,48px)',
        animation:'lbFade 0.3s ease',
      }}
    >
      <style>{`@keyframes lbFade{from{opacity:0}to{opacity:1}} @keyframes lbUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div onClick={e => e.stopPropagation()} style={{
        width:'min(1000px, 100%)', maxHeight:'90vh', display:'flex', flexDirection:'column',
        background:'linear-gradient(160deg,#0A0A0C,#050506)', border:`1px solid ${accent}44`,
        borderRadius:'8px', overflow:'hidden', boxShadow:`0 30px 80px rgba(0,0,0,0.7), 0 0 60px ${accent}22`,
        animation:'lbUp 0.4s var(--ease-expo)',
      }}>
        {/* header */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 24px', borderBottom:'1px solid #232329', background:'#121216' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'12px' }}>
            <div style={{ width:'9px', height:'9px', borderRadius:'50%', background:accent, boxShadow:`0 0 10px ${accent}` }}/>
            <div>
              <div style={{ fontFamily:"'Archivo',sans-serif", fontWeight:700, fontSize:'15px', color:'#F2F2EE' }}>{project.title}</div>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'10.5px', color:'#56565F', letterSpacing:'0.05em' }}>VERIFICATION ARTIFACTS · {project.tag}</div>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" style={{
            background:'none', border:'1px solid #232329', borderRadius:'4px', cursor:'pointer',
            width:'34px', height:'34px', display:'flex', alignItems:'center', justifyContent:'center', color:'#8A8A93',
          }}><X size={16}/></button>
        </div>

        {/* body */}
        <div style={{ flex:1, overflowY:'auto', padding:'24px' }}>
          {hasReports ? (
            <div>
              <div style={{ position:'relative', borderRadius:'6px', overflow:'hidden', border:'1px solid #232329', background:'#000' }}>
                <img
                  src={`/reports/${project.reportFolder}/${reports[idx]}`}
                  alt={`${project.title} report ${idx+1}`}
                  style={{ width:'100%', display:'block', maxHeight:'62vh', objectFit:'contain', background:'#000' }}
                />
                {reports.length > 1 && (
                  <>
                    <button onClick={() => setIdx(i => (i - 1 + reports.length) % reports.length)} style={navBtn('left')}><ChevronLeft size={20}/></button>
                    <button onClick={() => setIdx(i => (i + 1) % reports.length)} style={navBtn('right')}><ChevronRight size={20}/></button>
                  </>
                )}
              </div>
              {/* thumbnails */}
              {reports.length > 1 && (
                <div style={{ display:'flex', gap:'8px', marginTop:'14px', flexWrap:'wrap' }}>
                  {reports.map((r, i) => (
                    <button key={r} onClick={() => setIdx(i)} style={{
                      width:'70px', height:'48px', borderRadius:'4px', overflow:'hidden', cursor:'pointer',
                      border: i===idx ? `2px solid ${accent}` : '1px solid #232329', padding:0, background:'#000',
                    }}>
                      <img src={`/reports/${project.reportFolder}/${r}`} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
                    </button>
                  ))}
                </div>
              )}
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'11px', color:'#56565F', marginTop:'12px', textAlign:'center' }}>
                {idx + 1} / {reports.length} — {reports[idx]}
              </div>
            </div>
          ) : (
            /* EMPTY STATE — tells Sai exactly where to drop screenshots */
            <div style={{ textAlign:'center', padding:'48px 24px' }}>
              <div style={{ width:'72px', height:'72px', margin:'0 auto 20px', borderRadius:'50%', background:'#121216', border:`1px solid ${accent}44`, display:'flex', alignItems:'center', justifyContent:'center', color:accent }}>
                <ImageOff size={30}/>
              </div>
              <h4 style={{ fontFamily:"'Archivo',sans-serif", fontSize:'18px', fontWeight:700, color:'#F2F2EE', marginBottom:'10px' }}>No reports uploaded yet</h4>
              <p style={{ fontSize:'13.5px', color:'#8A8A93', maxWidth:'440px', margin:'0 auto 24px', lineHeight:1.6 }}>
                Drop your coverage reports, simulation logs, and waveform screenshots here to showcase the verification results for this project.
              </p>
              <div style={{ display:'inline-flex', flexDirection:'column', gap:'8px', textAlign:'left', background:'#0A0A0C', border:'1px solid #232329', borderRadius:'6px', padding:'18px 22px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:'8px', fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color:'#FFC233', marginBottom:'4px' }}>
                  <FolderOpen size={14}/> HOW TO ADD
                </div>
                <code style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color:'#8A8A93' }}>1. Add images to <span style={{color:'#19C37D'}}>public/reports/{project.reportFolder}/</span></code>
                <code style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color:'#8A8A93' }}>2. List filenames in <span style={{color:'#19C37D'}}>src/data/projects.js</span></code>
                <code style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color:'#56565F' }}>   reports: ['coverage.png', 'sim_log.png']</code>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function navBtn(side) {
  return {
    position:'absolute', top:'50%', [side]:'12px', transform:'translateY(-50%)',
    width:'40px', height:'40px', borderRadius:'50%', border:'none', cursor:'pointer',
    background:'rgba(5,5,6,0.7)', color:'#FAFAF7', display:'flex', alignItems:'center', justifyContent:'center',
    backdropFilter:'blur(4px)',
  };
}
