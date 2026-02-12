import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';
import { FloatingRing, Starfield, OrbitingCubes } from './HomeHeroLayers';

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const prefersReducedMotion = useReducedMotionPreference();

  useFrame((state) => {
    if (!meshRef.current || prefersReducedMotion) return;
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
  });

  return (
    <Sphere ref={meshRef} args={[1, 100, 100]} scale={2.5}>
      <MeshDistortMaterial
        color="#4a90e2"
        attach="material"
        distort={prefersReducedMotion ? 0 : 0.4}
        speed={prefersReducedMotion ? 0 : 2}
        roughness={0.1}
        metalness={0.9}
        emissive="#2a5a9e"
        emissiveIntensity={0.3}
      />
    </Sphere>
  );
}

function ParticleField() {
  const prefersReducedMotion = useReducedMotionPreference();
  const points = useRef<THREE.Points>(null);

  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(1500 * 3);
    for (let i = 0; i < 1500; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!points.current || prefersReducedMotion) return;
    points.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    points.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlesPosition, 3]}
          count={particlesPosition.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#6b9bd1"
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HomeHeroScene() {
  const prefersReducedMotion = useReducedMotionPreference();

  if (prefersReducedMotion) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-background via-accent/10 to-background" />
    );
  }

  return (
    <div className="absolute inset-0 opacity-50 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 75 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.6} color="#4a90e2" />
        <pointLight position={[0, 10, -10]} intensity={0.4} color="#6b9bd1" />
        <spotLight
          position={[5, 5, 5]}
          angle={0.3}
          penumbra={1}
          intensity={0.5}
          castShadow
        />
        
        <Starfield count={800} />
        <AnimatedSphere />
        <ParticleField />
        
        <FloatingRing
          radius={3.5}
          tubeRadius={0.05}
          position={[0, 0, 0]}
          color="#4a90e2"
          speed={0.2}
        />
        <FloatingRing
          radius={4.2}
          tubeRadius={0.04}
          position={[0, 0, 0]}
          color="#6b9bd1"
          speed={-0.15}
        />
        <FloatingRing
          radius={5}
          tubeRadius={0.03}
          position={[0, 0, 0]}
          color="#8ab4e5"
          speed={0.1}
        />
        
        <OrbitingCubes count={12} />
      </Canvas>
    </div>
  );
}
