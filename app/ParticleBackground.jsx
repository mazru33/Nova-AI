'use client'
import { useCallback } from 'react';
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticleBackground() {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      className="absolute inset-0 -z-10"
      init={particlesInit}
      options={{
        background: { color: "#1a1a2e" },
        fpsLimit: 60,
        interactivity: {
          events: { onHover: { enable: true, mode: "repulse" } },
          modes: { repulse: { distance: 100 } }
        },
        particles: {
          color: { value: ["#ff007f", "#ff004c"] },
          links: { enable: true, color: "#ff004c", distance: 150 },
          move: { enable: true, speed: 1 },
          number: { value: 80 },
          opacity: { value: 0.6 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 5 } },
        },
        detectRetina: true
      }}
    />
  )
}
