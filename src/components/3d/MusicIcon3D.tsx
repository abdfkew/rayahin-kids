import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { Suspense } from 'react';

const Music3D = () => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group>
        {/* Note stem */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 1.2, 32]} />
          <meshStandardMaterial color="#22c55e" metalness={0.7} roughness={0.3} />
        </mesh>
        
        {/* Note head */}
        <mesh position={[0, -0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <sphereGeometry args={[0.3, 32, 32]} />
          <meshStandardMaterial color="#4ade80" metalness={0.6} roughness={0.2} />
        </mesh>
        
        {/* Top flag */}
        <mesh position={[0.3, 0.8, 0]}>
          <boxGeometry args={[0.4, 0.3, 0.05]} />
          <meshStandardMaterial color="#22c55e" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
};

export const MusicIcon3D = () => {
  return (
    <div className="w-24 h-24 mx-auto">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          <Music3D />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Suspense>
      </Canvas>
    </div>
  );
};