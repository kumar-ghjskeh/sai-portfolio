import { projects } from '../../data/projects';
import ProjectCard from './ProjectCard';
import { useScrollFadeUp } from '../../hooks/useScrollAnimation';
import { Plus } from 'lucide-react';

export default function Projects() {
  const ref = useScrollFadeUp('.project-card', { stagger: 0.15 });

  return (
    <section id="projects" ref={ref} style={{ background:'#080B12' }}>
      <div className="container">
        <span className="eyebrow">// PROJECTS</span>
        <h2 className="section-heading" style={{ marginBottom:'48px' }}>Verification Lab</h2>

        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(320px, 1fr))',
          gap:'24px',
        }}>
          {projects.map((p) => (
            <div key={p.id} className="project-card">
              <ProjectCard project={p} />
            </div>
          ))}

          <div style={{
            height:'260px', border:'1.5px dashed #1C2A3A', borderRadius:'8px',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
            gap:'12px', color:'#4A5568', cursor:'pointer', transition:'border-color 0.2s, color 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor='#00E5FF'; e.currentTarget.style.color='#00E5FF'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='#1C2A3A'; e.currentTarget.style.color='#4A5568'; }}
          >
            <Plus size={32}/>
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'13px' }}>Add Project</span>
          </div>
        </div>
      </div>
    </section>
  );
}
