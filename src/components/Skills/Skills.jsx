import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useScrollFadeUp } from '../../hooks/useScrollAnimation';
import SkillSphere from './SkillSphere';

const spheres = [
  { name: 'SystemVerilog', pos: [2, 0.5, 1],   color: '#00E5FF', size: 0.35 },
  { name: 'UVM',           pos: [-2, 0.2, 1],  color: '#00E5FF', size: 0.32 },
  { name: 'SVA',           pos: [0, 1.5, 2],   color: '#00E5FF', size: 0.28 },
  { name: 'VCS',           pos: [2, -0.5, -1], color: '#FFB347', size: 0.30 },
  { name: 'Verdi',         pos: [-1.5, 1, -1], color: '#FFB347', size: 0.28 },
  { name: 'Xcelium',       pos: [0, -1.5, 1],  color: '#FFB347', size: 0.25 },
  { name: 'QuestaSim',     pos: [1.5, -1, 2],  color: '#FFB347', size: 0.25 },
  { name: 'AXI4',          pos: [-2, -0.8, 0], color: '#E8EDF3', size: 0.30 },
  { name: 'Python',        pos: [0.5, 2, -1],  color: '#7A8FA6', size: 0.28 },
  { name: 'Tcl',           pos: [-0.5, -2, 0], color: '#7A8FA6', size: 0.24 },
];

const toolGrid = [
  'Synopsys VCS','Cadence Verdi','Cadence Xcelium','Mentor QuestaSim',
  'SystemVerilog','Python','Tcl / Shell','Git / GitHub','Linux','MATLAB',
];

export default function Skills() {
  const ref = useScrollFadeUp();

  return (
    <section id="skills" ref={ref} style={{ background:'#0D1117' }}>
      <div className="container">
        <span className="eyebrow">// SKILLS</span>
        <h2 className="section-heading" style={{ marginBottom:'48px' }}>Tools & Technologies</h2>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'48px', alignItems:'center' }}>
          <div style={{ height:'420px', borderRadius:'12px', overflow:'hidden', border:'1px solid #1C2A3A' }}>
            <Canvas camera={{ position:[0,0,6], fov:50 }}>
              <ambientLight intensity={0.3}/>
              <pointLight position={[5,5,5]} intensity={1} color="#00E5FF"/>
              <pointLight position={[-5,-5,0]} intensity={0.5} color="#FFB347"/>
              <Suspense fallback={null}>
                {spheres.map((s) => (
                  <SkillSphere key={s.name} name={s.name} position={s.pos} color={s.color} size={s.size} />
                ))}
              </Suspense>
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5}/>
            </Canvas>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
            {toolGrid.map((tool) => (
              <div key={tool} className="card" style={{ padding:'14px 18px', textAlign:'center', cursor:'default' }}>
                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'13px', color:'#E8EDF3' }}>{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
