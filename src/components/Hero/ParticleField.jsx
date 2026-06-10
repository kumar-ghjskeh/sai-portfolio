import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PALETTE = [
  new THREE.Color('#E8112D'), // red
  new THREE.Color('#FFC233'), // gold
  new THREE.Color('#1B49E0'), // blue
  new THREE.Color('#19C37D'), // green
  new THREE.Color('#FAFAF7'), // white
];

export default function ParticleField({ count = 300 }) {
  const mesh = useRef();

  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 9;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      vel[i * 3]     = (Math.random() - 0.5) * 0.0024;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.0024;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.0012;
      // weight palette toward red/gold/blue
      const c = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    return [pos, vel, col];
  }, [count]);

  useFrame(() => {
    if (!mesh.current) return;
    const pos = mesh.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      pos[i * 3]     += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      pos[i * 3 + 2] += velocities[i * 3 + 2];
      if (Math.abs(pos[i * 3])     > 4.5) velocities[i * 3]     *= -1;
      if (Math.abs(pos[i * 3 + 1]) > 3)   velocities[i * 3 + 1] *= -1;
      if (Math.abs(pos[i * 3 + 2]) > 2)   velocities[i * 3 + 2] *= -1;
    }
    mesh.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.026} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}
