import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { Suspense } from 'react';

const Target3D = () => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh>
        <torusGeometry args={[1, 0.15, 16, 100]} />
        <meshStandardMaterial color="#22c55e" metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.6, 0.12, 16, 100]} />
        <meshStandardMaterial color="#4ade80" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color="#22c55e" metalness={0.8} roughness={0.2} />
      </mesh>
    </Float>
  );
};

export const TargetIcon3D = () => {
  return (
    <div className="w-24 h-24 mx-auto">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          <Target3D />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Suspense>
      </Canvas>
    </div>
  );
};