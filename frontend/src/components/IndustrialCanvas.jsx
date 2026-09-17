import { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';

function RotatingGear({ position, size = 1, speed = 0.3, color = '#CC1F1F' }) {
  const meshRef = useRef();
  const gearShape = useMemo(() => {
    const shape = new THREE.Shape();
    const teeth = 12;
    const outerR = size;
    const innerR = size * 0.7;
    const toothH = size * 0.15;

    for (let i = 0; i < teeth; i++) {
      const a1 = (i / teeth) * Math.PI * 2;
      const a2 = ((i + 0.3) / teeth) * Math.PI * 2;
      const a3 = ((i + 0.5) / teeth) * Math.PI * 2;
      const a4 = ((i + 0.8) / teeth) * Math.PI * 2;
      const r1 = outerR;
      const r2 = outerR + toothH;

      if (i === 0) shape.moveTo(Math.cos(a1) * r1, Math.sin(a1) * r1);
      shape.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2);
      shape.lineTo(Math.cos(a3) * r2, Math.sin(a3) * r2);
      shape.lineTo(Math.cos(a4) * r1, Math.sin(a4) * r1);
    }

    shape.closePath();
    const hole = new THREE.Path();
    const holeSegments = 32;
    for (let i = 0; i <= holeSegments; i++) {
      const angle = (i / holeSegments) * Math.PI * 2;
      const x = Math.cos(angle) * innerR * 0.4;
      const y = Math.sin(angle) * innerR * 0.4;
      if (i === 0) hole.moveTo(x, y);
      else hole.lineTo(x, y);
    }
    shape.holes.push(hole);
    return shape;
  }, [size]);

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.z += delta * speed;
  });

  const extrudeSettings = useMemo(() => ({
    depth: size * 0.18,
    bevelEnabled: true,
    bevelThickness: size * 0.03,
    bevelSize: size * 0.02,
    bevelSegments: 3,
  }), [size]);

  return (
    <mesh ref={meshRef} position={position} castShadow>
      <extrudeGeometry args={[gearShape, extrudeSettings]} />
      <meshStandardMaterial color={color} metalness={0.8} roughness={0.18} emissive={color} emissiveIntensity={0.18} envMapIntensity={1.6} />
    </mesh>
  );
}

function FloatingParticles({ count = 80 }) {
  const meshRef = useRef();
  const positions = useMemo(() => {
    const values = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      values[i * 3] = (Math.sin(i * 12.9898) * 0.5) * 30;
      values[i * 3 + 1] = (Math.sin(i * 78.233) * 0.5) * 30;
      values[i * 3 + 2] = (Math.sin(i * 37.719) * 0.5) * 20;
    }
    return values;
  }, [count]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.02;
      meshRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#E02020" size={0.08} transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

function MetallicSphere({ position, size = 1 }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[size, 64, 64]} />
      <MeshDistortMaterial color="#1a1a1a" metalness={0.95} roughness={0.1} distort={0.3} speed={1.5} envMapIntensity={2} />
    </mesh>
  );
}

function MetallicTorus({ position, size = 1 }) {
  const meshRef = useRef();

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15;
      meshRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[size, size * 0.35, 32, 64]} />
        <meshStandardMaterial color="#CC1F1F" metalness={0.82} roughness={0.12} emissive="#CC1F1F" emissiveIntensity={0.16} envMapIntensity={1.8} />
      </mesh>
    </Float>
  );
}

function RollingScrew({ position, size = 1, speed = 0.25, color = '#CC1F1F' }) {
  const groupRef = useRef();

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.x += delta * speed;
      groupRef.current.rotation.z += delta * speed * 0.45;
    }
  });

  return (
    <group ref={groupRef} position={position} rotation={[0.35, 0.5, 0.2]}>
      <mesh castShadow>
        <cylinderGeometry args={[size * 0.22, size * 0.22, size * 1.9, 24]} />
        <meshStandardMaterial color={color} metalness={0.82} roughness={0.16} emissive={color} emissiveIntensity={0.2} envMapIntensity={1.8} />
      </mesh>
      {[-0.7, -0.35, 0, 0.35, 0.7].map((offset) => (
        <mesh key={offset} position={[0, offset * size, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[size * 0.25, size * 0.055, 12, 28]} />
          <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.14} envMapIntensity={1.9} />
        </mesh>
      ))}
      <mesh position={[0, size * 1.02, 0]}>
        <coneGeometry args={[size * 0.22, size * 0.35, 24]} />
        <meshStandardMaterial color={color} metalness={0.82} roughness={0.16} emissive={color} emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
}

function IndustrialScene() {
  const { viewport } = useThree();
  const scale = Math.min(viewport.width, viewport.height) / 10;

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[10, 10, 5]} intensity={2} color="#ffffff" />
      <pointLight position={[-5, 5, 5]} intensity={1.5} color="#CC1F1F" />
      <pointLight position={[5, -5, 3]} intensity={0.8} color="#E02020" />
      <spotLight position={[0, 10, 10]} angle={0.3} penumbra={1} intensity={1} color="#ffffff" />
      <Environment preset="city" />
      <RotatingGear position={[-3.5 * scale, 1.5 * scale, -2]} size={1.2 * scale} speed={0.2} color="#CC1F1F" />
      <RotatingGear position={[-2.2 * scale, 0.2 * scale, -1.5]} size={0.8 * scale} speed={-0.3} color="#222222" />
      <RotatingGear position={[3 * scale, -1 * scale, -3]} size={1 * scale} speed={0.25} color="#333333" />
      <MetallicSphere position={[3.5 * scale, 2 * scale, -2]} size={0.6 * scale} />
      <MetallicTorus position={[0, -2 * scale, -4]} size={0.7 * scale} />
      <RollingScrew position={[2.2 * scale, 1.3 * scale, -1]} size={1.1 * scale} speed={0.3} />
      <RollingScrew position={[-3 * scale, -1.5 * scale, -2]} size={0.75 * scale} speed={-0.22} color="#444444" />
      <FloatingParticles count={100} />
    </>
  );
}

export default function IndustrialCanvas() {
  return (
    <div className="canvas-container" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 10], fov: 55 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <Suspense fallback={null}>
          <IndustrialScene />
        </Suspense>
      </Canvas>
    </div>
  );
}