import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useScrollFadeUp } from '../../hooks/useScrollAnimation';
import SkillSphere from './SkillSphere';

const spheres = [
  { name: 'SystemVerilog', pos: [2, 0.5, 1],   color: '#E8112D', size: 0.36 },
  { name: 'UVM',           pos: [-2, 0.2, 1],  color: '#E8112D', size: 0.33 },
  { name: 'SVA',           pos: [0, 1.5, 2],   color: '#E8112D', size: 0.28 },
  { name: 'VCS',           pos: [2, -0.5, -1], color: '#1B49E0', size: 0.31 },
  { name: 'QuestaSim',     pos: [-1.5, 1, -1], color: '#1B49E0', size: 0.29 },
  { name: 'GTKWave',       pos: [0, -1.5, 1],  color: '#1B49E0', size: 0.26 },
  { name: 'AXI4',          pos: [1.5, -1, 2],  color: '#FFC233', size: 0.28 },
  { name: 'CDC',           pos: [-2, -0.8, 0], color: '#FFC233', size: 0.30 },
  { name: 'C/C++',         pos: [0.5, 2, -1],  color: '#19C37D', size: 0.28 },
  { name: 'Python',        pos: [-0.5, -2, 0], color: '#19C37D', size: 0.26 },
];

const toolGrid = [
  'Synopsys VCS','Siemens QuestaSim','GTKWave','Synopsys DC',
  'Yosys','Vivado','SystemVerilog','Verilog',
  'C/C++','Python','TCL','Git · Linux · Makefiles',
];

export default function Skills() {
  const ref = useScrollFadeUp();

  return (
    <section id="skills" ref={ref} style={{ background:'#0A0A0C' }}>
      <div className="container">
        <span className="eyebrow">Capabilities</span>
        <h2 className="section-heading" style={{ marginBottom:'48px' }}>Skills & Tools</h2>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'48px', alignItems:'center' }} className="skills-grid">
          <div style={{ height:'440px', borderRadius:'8px', overflow:'hidden', border:'1px solid #232329', background:'radial-gradient(ellipse at center, #0A0A0C, #050506)' }}>
            <Canvas camera={{ position:[0,0,6], fov:50 }}>
              <ambientLight intensity={0.3}/>
              <pointLight position={[5,5,5]} intensity={1.2} color="#E8112D"/>
              <pointLight position={[-5,-5,0]} intensity={0.8} color="#1B49E0"/>
              <pointLight position={[0,5,-5]} intensity={0.6} color="#FFC233"/>
              <Suspense fallback={null}>
                {spheres.map((s) => (
                  <SkillSphere key={s.name} name={s.name} position={s.pos} color={s.color} size={s.size} />
                ))}
              </Suspense>
              <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6}/>
            </Canvas>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px' }}>
            {toolGrid.map((tool) => (
              <div key={tool} className="card" style={{ padding:'15px 18px', textAlign:'center' }}>
                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:'12.5px', color:'#F2F2EE' }}>{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 880px){ .skills-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}
