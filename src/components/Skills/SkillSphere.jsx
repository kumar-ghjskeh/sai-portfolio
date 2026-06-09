import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';

export default function SkillSphere({ name, position, color, size = 0.3, speed = 0.4 }) {
  const ref = useRef();
  const [hovered, setHovered] = useState(false);
  const angle = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    angle.current += delta * speed;
    ref.current.position.x = position[0] * Math.cos(angle.current) - position[2] * Math.sin(angle.current);
    ref.current.position.z = position[0] * Math.sin(angle.current) + position[2] * Math.cos(angle.current);
    ref.current.position.y = position[1] + Math.sin(angle.current * 0.7) * 0.2;
    const s = hovered ? size * 1.4 : size;
    ref.current.scale.setScalar(ref.current.scale.x + (s - ref.current.scale.x) * 0.1);
  });

  return (
    <group ref={ref}>
      <mesh onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color={color} roughness={0.4} metalness={0.6}
          emissive={color} emissiveIntensity={hovered ? 0.4 : 0.1}
        />
      </mesh>
      <Text
        position={[0, 1.4, 0]}
        fontSize={0.18}
        color="#E8EDF3"
        anchorX="center"
        anchorY="middle"
      >{name}</Text>
    </group>
  );
}
