import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import ParticleField from './ParticleField';

function ChipMesh() {
  const meshRef = useRef();
  const { camera, mouse } = useThree();
  const [hovered, setHovered] = useState(false);
  const targetRot = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    meshRef.current.rotation.y += 0.003;
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.1;

    targetRot.current.x = mouse.y * 0.08;
    targetRot.current.y = mouse.x * 0.08;
    camera.rotation.x += (targetRot.current.x - camera.rotation.x) * 0.05;
    camera.rotation.y += (targetRot.current.y - camera.rotation.y) * 0.05;
  });

  return (
    <RoundedBox
      ref={meshRef}
      args={[2, 2, 0.3]}
      radius={0.05}
      smoothness={4}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <meshStandardMaterial
        color={hovered ? '#0A1628' : '#080B12'}
        roughness={0.3}
        metalness={0.9}
        emissive="#00E5FF"
        emissiveIntensity={hovered ? 0.15 : 0.05}
      />
    </RoundedBox>
  );
}

export default function ChipModel() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[-3, 3, 2]} intensity={2} color="#00E5FF" />
      <pointLight position={[3, -2, 1]} intensity={1} color="#FFB347" />
      <ChipMesh />
      <ParticleField count={250} />
      <EffectComposer>
        <Bloom threshold={0.9} strength={0.4} radius={0.8} />
      </EffectComposer>
    </>
  );
}
