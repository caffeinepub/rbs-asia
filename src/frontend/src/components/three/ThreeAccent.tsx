import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface AnimatedBoxProps {
  position: [number, number, number];
  color: string;
}

function AnimatedBox({ position, color }: AnimatedBoxProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3 + position[0];
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2 + position[1];
  });

  return (
    <Box ref={meshRef} position={position} args={[0.5, 0.5, 0.5]}>
      <meshStandardMaterial color={color} metalness={0.7} roughness={0.2} />
    </Box>
  );
}

interface ThreeAccentProps {
  theme?: 'investment' | 'market' | 'credit';
}

export default function ThreeAccent({ theme = 'investment' }: ThreeAccentProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  const colors = {
    investment: '#5a7fc7',
    market: '#6b9bd1',
    credit: '#7a6bc7',
  };

  if (prefersReducedMotion) {
    return (
      <div
        className="w-full h-48 rounded-lg"
        style={{
          background: `linear-gradient(135deg, ${colors[theme]}20 0%, ${colors[theme]}10 100%)`,
        }}
      />
    );
  }

  return (
    <div className="w-full h-48 rounded-lg overflow-hidden">
      <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        <AnimatedBox position={[-0.8, 0, 0]} color={colors[theme]} />
        <AnimatedBox position={[0, 0.8, 0]} color={colors[theme]} />
        <AnimatedBox position={[0.8, -0.8, 0]} color={colors[theme]} />
      </Canvas>
    </div>
  );
}
