"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";
import { Environment } from "@react-three/drei";

export function Lights() {
  const cyanLightRef = useRef<THREE.PointLight>(null);
  const accentLightRef = useRef<THREE.PointLight>(null);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const p = globalScrollState.progress;

    if (cyanLightRef.current) {
      // Breathing light intensity driven by scroll + time
      const baseIntensity = 1.4 + Math.sin(time * 1.2) * 0.4;
      cyanLightRef.current.intensity = THREE.MathUtils.damp(
        cyanLightRef.current.intensity,
        baseIntensity,
        2,
        delta
      );
      // Follow mouse smoothly
      cyanLightRef.current.position.x = THREE.MathUtils.damp(
        cyanLightRef.current.position.x,
        globalScrollState.mouseX * 5,
        3,
        delta
      );
      cyanLightRef.current.position.y = THREE.MathUtils.damp(
        cyanLightRef.current.position.y,
        globalScrollState.mouseY * 3,
        3,
        delta
      );
    }

    if (accentLightRef.current) {
      // Orbiting accent light for depth
      accentLightRef.current.position.x = Math.sin(time * 0.5) * 6;
      accentLightRef.current.position.z = Math.cos(time * 0.5) * 6;
      accentLightRef.current.position.y = Math.sin(time * 0.3) * 2 + 1;
      // Intensity ramps up in deeper sections
      accentLightRef.current.intensity = THREE.MathUtils.damp(
        accentLightRef.current.intensity,
        0.5 + p * 1.5,
        2,
        delta
      );
    }
  });

  return (
    <>
      {/* Dark cinematic ambient */}
      <ambientLight intensity={0.25} color="#151520" />

      {/* Main directional key light */}
      <directionalLight
        position={[10, 20, 15]}
        intensity={0.85}
        color="#F0F0FF"
      />

      {/* Cool rim light for edge definition */}
      <directionalLight
        position={[-12, -8, -10]}
        intensity={0.35}
        color="#6B7280"
      />

      {/* Primary Cyan Accent — reactive to cursor */}
      <pointLight
        ref={cyanLightRef}
        position={[2, -1, 4]}
        color="#00F5D4"
        intensity={1.4}
        distance={20}
        decay={2}
      />

      {/* Orbiting warm/cool accent for depth */}
      <pointLight
        ref={accentLightRef}
        position={[5, 1, 5]}
        color="#7B61FF"
        intensity={0.6}
        distance={15}
        decay={2}
      />

      {/* Minimal environment for metallic reflections */}
      <Environment preset="night" background={false} />
    </>
  );
}
