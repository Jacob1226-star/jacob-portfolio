import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  MeshDistortMaterial,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";

function GeometricShape() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const wireframeRef = useRef<THREE.Mesh>(null!);

  const geometry = useMemo(() => {
    return new THREE.TorusKnotGeometry(1, 0.35, 128, 32, 2, 3);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.3;
    meshRef.current.rotation.y = t * 0.2;
    meshRef.current.rotation.z = Math.cos(t * 0.2) * 0.2;
    wireframeRef.current.rotation.x = Math.sin(t * 0.3 + Math.PI) * 0.3;
    wireframeRef.current.rotation.y = t * 0.2 + 1;
    wireframeRef.current.rotation.z = Math.cos(t * 0.2 + Math.PI) * 0.2;
  });

  return (
    <>
      {/* Solid mesh */}
      <mesh ref={meshRef} geometry={geometry}>
        <MeshDistortMaterial
          color="#06d6a0"
          emissive="#06d6a0"
          emissiveIntensity={0.15}
          roughness={0.2}
          metalness={0.1}
          distort={0.15}
          speed={2}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={wireframeRef} geometry={geometry}>
        <meshBasicMaterial
          color="#7c3aed"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </>
  );
}

function Particles() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null!);

  useFrame((state) => {
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#06d6a0"
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.3} />
        <spotLight
          position={[5, 5, 5]}
          angle={0.3}
          penumbra={1}
          intensity={1.5}
          color="#06d6a0"
        />
        <spotLight
          position={[-5, -3, -2]}
          angle={0.4}
          penumbra={1}
          intensity={1}
          color="#7c3aed"
        />
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <GeometricShape />
        </Float>
        <Particles />
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.3}
          scale={5}
          blur={2}
          far={4}
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
