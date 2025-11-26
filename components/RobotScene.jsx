"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";


import { useRef } from "react";

function Robot({ talking }) {
  const head = useRef();
  const glow = useRef();

  useFrame((state, delta) => {
    if (talking && glow.current) {
      glow.current.scale.set(
        1 + Math.sin(state.clock.elapsedTime * 6) * 0.2,
        1 + Math.sin(state.clock.elapsedTime * 6) * 0.2,
        1 + Math.sin(state.clock.elapsedTime * 6) * 0.2
      );
    }
  });

  return (
    <group>
      {/* Head */}
      <mesh ref={head} position={[0, 1.2, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#ff4dff" emissive="#991199" emissiveIntensity={1}/>
      </mesh>

      {/* Body */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.3, 0.45, 1.2, 32]} />
        <meshStandardMaterial color="#550055" />
      </mesh>

      {/* Talking Glow */}
      {talking && (
        <mesh ref={glow} position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.52, 32, 32]} />
          <meshStandardMaterial 
            color="#ff33ff"
            emissive="#ff00ff"
            emissiveIntensity={4}
            transparent
            opacity={0.3}
          />
        </mesh>
      )}
    </group>
  );
}

export default function RobotScene({ talking }) {
  return (
    <Canvas camera={{ position: [2, 2, 3] }}>
      <ambientLight intensity={0.8} />
      <spotLight position={[5, 5, 5]} intensity={2} />
      <OrbitControls enableZoom={false} />
      <Robot talking={talking} />
    </Canvas>
  );
}
