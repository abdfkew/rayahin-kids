import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { Suspense } from 'react';

const Users3D = () => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group>
        {/* Person 1 */}
        <group position={[-0.6, 0, 0]}>
          <mesh position={[0, 0.3, 0]}>
            <sphereGeometry args={[0.25, 32, 32]} />
            <meshStandardMaterial color="#3b82f6" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.3, 0.4, 0.6, 32]} />
            <meshStandardMaterial color="#60a5fa" metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
        
        {/* Person 2 */}
        <group position={[0.6, 0, 0]}>
          <mesh position={[0, 0.3, 0]}>
            <sphereGeometry args={[0.25, 32, 32]} />
            <meshStandardMaterial color="#3b82f6" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.3, 0.4, 0.6, 32]} />
            <meshStandardMaterial color="#60a5fa" metalness={0.5} roughness={0.4} />
          </mesh>
        </group>
      </group>
    </Float>
  );
};

export const UsersIcon3D = () => {
  return (
    <div className="w-24 h-24 mx-auto">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          <Users3D />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Suspense>
      </Canvas>
    </div>
  );
};