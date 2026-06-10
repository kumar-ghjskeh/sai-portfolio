import { useState } from 'react';
import { projects } from '../../data/projects';
import ProjectCard from './ProjectCard';
import ReportLightbox from './ReportLightbox';
import { useScrollFadeUp } from '../../hooks/useScrollAnimation';
import { Plus } from 'lucide-react';

export default function Projects() {
  const ref = useScrollFadeUp('.project-card', { stagger: 0.12 });
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" ref={ref} style={{ background:'#050506' }}>
      <div className="container">
        <span className="eyebrow">Verification Lab</span>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'16px', marginBottom:'54px' }}>
          <h2 className="section-heading" style={{ marginBottom:0 }}>Projects</h2>
          <p style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', color:'#56565F', maxWidth:'320px', lineHeight:1.6, letterSpacing:'0.03em' }}>
            // CLICK <span style={{color:'#E8112D'}}>REPORTS</span> ON ANY PROJECT TO VIEW COVERAGE, LOGS & WAVEFORM ARTIFACTS
          </p>
        </div>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(330px, 1fr))',
          gap:'24px',
        }}>
          {projects.map((p, i) => (
            <div key={p.id} className="project-card">
              <ProjectCard project={p} index={i} onOpenReports={setActiveProject} />
            </div>
          ))}

          {/* Add-project placeholder (clean interface to extend later) */}
          <div style={{
            minHeight:'380px', border:'1.5px dashed #232329', borderRadius:'6px',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
            gap:'14px', color:'#56565F', transition:'border-color 0.3s, color 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor='#E8112D'; e.currentTarget.style.color='#E8112D'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='#232329'; e.currentTarget.style.color='#56565F'; }}
          >
            <Plus size={30}/>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12px', letterSpacing:'0.05em' }}>NEW PROJECT</span>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'10px', color:'#56565F', maxWidth:'180px', textAlign:'center', lineHeight:1.5 }}>Add to src/data/projects.js</span>
          </div>
        </div>
      </div>

      {activeProject && <ReportLightbox project={activeProject} onClose={() => setActiveProject(null)} />}
    </section>
  );
}
