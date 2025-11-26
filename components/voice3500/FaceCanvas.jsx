"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function FaceCanvas({ isTalking, speakingText }) {
  const mountRef = useRef();

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    // Scene basic
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02031a, 0.06);

    const w = el.clientWidth;
    const h = el.clientHeight;

    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    camera.position.set(0, 0.6, 2.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    // Lights
    const key = new THREE.PointLight(0xff2d6f, 1.6, 6);
    key.position.set(1.2, 1.2, 1);
    scene.add(key);

    const rim = new THREE.PointLight(0x1f8cff, 0.9, 8);
    rim.position.set(-1.2, -0.6, 2);
    scene.add(rim);

    // Simple stylized face using spheres and rings
    const faceGroup = new THREE.Group();

    // head
    const headGeo = new THREE.SphereGeometry(0.8, 64, 64);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x0a1020,
      metalness: 0.7,
      roughness: 0.15,
      envMapIntensity: 0.8,
    });
    const head = new THREE.Mesh(headGeo, headMat);
    faceGroup.add(head);

    // visor (shiny front)
    const visorGeo = new THREE.SphereGeometry(0.78, 64, 64, 0, Math.PI * 2, 0, Math.PI / 1.6);
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x0b9eff,
      emissive: 0x06263f,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.95,
      metalness: 0.9,
      roughness: 0.05,
    });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.rotation.x = 0.12;
    visor.position.z = 0.02;
    faceGroup.add(visor);

    // eyes - glowing strips
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff2d6f, toneMapped: false });
    const eyeGeom = new THREE.BoxGeometry(0.38, 0.06, 0.02);
    const leftEye = new THREE.Mesh(eyeGeom, eyeMat);
    const rightEye = leftEye.clone();
    leftEye.position.set(-0.19, 0.02, 0.74);
    rightEye.position.set(0.19, 0.02, 0.74);
    faceGroup.add(leftEye, rightEye);

    // mouth line
    const mouthMat = new THREE.MeshBasicMaterial({ color: 0xff6b88, toneMapped: false });
    const mouthGeom = new THREE.BoxGeometry(0.42, 0.03, 0.02);
    const mouth = new THREE.Mesh(mouthGeom, mouthMat);
    mouth.position.set(0, -0.15, 0.75);
    faceGroup.add(mouth);

    // neon ring around head
    const ringGeo = new THREE.RingGeometry(0.95, 1.04, 128);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xff007f, side: THREE.DoubleSide, transparent: true, opacity: 0.18 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.15;
    faceGroup.add(ring);

    scene.add(faceGroup);

    // small particles
    const particleGeo = new THREE.BufferGeometry();
    const count = 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({ color: 0xff2d6f, size: 0.02, transparent: true, opacity: 0.6 });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // resize handler
    function onResize() {
      const bw = el.clientWidth;
      const bh = el.clientHeight;
      camera.aspect = bw / bh;
      camera.updateProjectionMatrix();
      renderer.setSize(bw, bh);
    }
    window.addEventListener("resize", onResize);

    // animation
    let t = 0;
    const clock = new THREE.Clock();

    function animate() {
      const dt = clock.getDelta();
      t += dt;
      // head slow float
      faceGroup.rotation.y = Math.sin(t * 0.4) * 0.08;
      faceGroup.position.y = Math.sin(t * 0.6) * 0.02;

      // eyes pulse if talking
      const eyeScale = isTalking ? 1.35 + Math.sin(t * 20) * 0.05 : 1.0 + Math.sin(t * 2) * 0.01;
      leftEye.scale.set(eyeScale, 1, 1);
      rightEye.scale.set(eyeScale, 1, 1);

      // mouth widen slightly when talking
      mouth.scale.x = isTalking ? 1.4 : 1.0;

      // rotate particles slowly
      particles.rotation.y = t * 0.08;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    animate();

    // cleanup
    return () => {
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [isTalking]);

  // container style
  return (
    <div ref={mountRef} style={{ width: 420, height: 420, borderRadius: 24, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.7)" }} />
  );
}
