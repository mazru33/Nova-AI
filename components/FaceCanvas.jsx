"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

export default function FaceCanvas({ isTalking }) {
  const faceRef = useRef();
  const { scene } = useGLTF("/models/robot.glb");

  // Stars
  const starRef = useRef();
  const starCount = 300;
  const [stars] = useState(() => {
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i*3] = (Math.random() - 0.5) * 20;
      positions[i*3+1] = (Math.random() - 0.5) * 10;
      positions[i*3+2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  });

  useFrame((state) => {
    if (faceRef.current) {
      faceRef.current.rotation.y += 0.002;
    }
    if (starRef.current) {
      starRef.current.rotation.y += 0.001;
    }
  });

  return (
    <Canvas camera={{ position: [0, 1.5, 4], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5,5,5]} intensity={1} />
      <primitive ref={faceRef} object={scene} scale={1.5} />
      <points ref={starRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={starCount}
            array={stars}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.05} transparent opacity={0.8} />
      </points>
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
