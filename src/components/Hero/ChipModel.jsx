import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import ParticleField from './ParticleField';

function ChipMesh() {
  const meshRef = useRef();
  const coreRef = useRef();
  const { camera, mouse } = useThree();
  const [hovered, setHovered] = useState(false);
  const targetRot = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    meshRef.current.rotation.y += 0.004;
    meshRef.current.rotation.x = Math.sin(t * 0.4) * 0.06;
    meshRef.current.position.y = Math.sin(t * 0.5) * 0.1;
    if (coreRef.current) {
      coreRef.current.material.emissiveIntensity = 0.6 + Math.sin(t * 2) * 0.35;
    }

    targetRot.current.x = mouse.y * 0.1;
    targetRot.current.y = mouse.x * 0.1;
    camera.rotation.x += (targetRot.current.x - camera.rotation.x) * 0.05;
    camera.rotation.y += (targetRot.current.y - camera.rotation.y) * 0.05;
  });

  return (
    <group
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Chip body */}
      <RoundedBox args={[2.2, 2.2, 0.28]} radius={0.04} smoothness={4}>
        <meshStandardMaterial
          color={hovered ? '#15151A' : '#0B0B0E'}
          roughness={0.25}
          metalness={0.95}
          emissive="#E8112D"
          emissiveIntensity={hovered ? 0.12 : 0.04}
        />
      </RoundedBox>

      {/* Inner die plate */}
      <RoundedBox args={[1.5, 1.5, 0.32]} radius={0.02} smoothness={4} position={[0, 0, 0.01]}>
        <meshStandardMaterial color="#16161C" roughness={0.4} metalness={0.8} />
      </RoundedBox>

      {/* Glowing core */}
      <mesh ref={coreRef} position={[0, 0, 0.18]}>
        <boxGeometry args={[0.5, 0.5, 0.05]} />
        <meshStandardMaterial color="#E8112D" emissive="#E8112D" emissiveIntensity={0.9} toneMapped={false} />
      </mesh>

      {/* Pin rows (gold contacts) */}
      {[-1, 1].map((side) =>
        Array.from({ length: 7 }).map((_, i) => (
          <mesh key={`h${side}${i}`} position={[side * 1.18, -0.66 + i * 0.22, 0.05]}>
            <boxGeometry args={[0.18, 0.05, 0.05]} />
            <meshStandardMaterial color="#FFC233" emissive="#FFC233" emissiveIntensity={0.25} metalness={1} roughness={0.3} toneMapped={false} />
          </mesh>
        ))
      )}
      {[-1, 1].map((side) =>
        Array.from({ length: 7 }).map((_, i) => (
          <mesh key={`v${side}${i}`} position={[-0.66 + i * 0.22, side * 1.18, 0.05]}>
            <boxGeometry args={[0.05, 0.18, 0.05]} />
            <meshStandardMaterial color="#FFC233" emissive="#FFC233" emissiveIntensity={0.25} metalness={1} roughness={0.3} toneMapped={false} />
          </mesh>
        ))
      )}
    </group>
  );
}

export default function ChipModel() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[-3, 3, 2]} intensity={2.4} color="#E8112D" />
      <pointLight position={[3, -2, 1]} intensity={1.4} color="#1B49E0" />
      <pointLight position={[0, 2, 3]} intensity={1} color="#FFC233" />
      <ChipMesh />
      <ParticleField count={260} />
      <EffectComposer>
        <Bloom threshold={0.55} strength={0.7} radius={0.85} mipmapBlur />
      </EffectComposer>
    </>
  );
}
