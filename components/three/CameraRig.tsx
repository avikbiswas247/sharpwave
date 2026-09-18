"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";

export function CameraRig() {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0, 10));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const p = globalScrollState.progress;
    const mx = globalScrollState.mouseX;
    const my = globalScrollState.mouseY;

    // Cinematic scroll camera choreography across sections
    const targetPos = new THREE.Vector3(0, 0, 10);
    const targetLook = new THREE.Vector3(0, 0, 0);

    if (p < 0.18) {
      // Hero: immersive, slight dutch angle
      const subP = p / 0.18;
      targetPos.set(
        mx * 1.2,
        my * 0.8 - subP * 1.5,
        10 + subP * 3
      );
      targetLook.set(mx * 0.5, -subP * 0.5 + my * 0.3, 0);
    } else if (p < 0.35) {
      // About: shift left to reveal cube field on right
      const subP = (p - 0.18) / (0.35 - 0.18);
      targetPos.set(
        -2 + mx * 0.6,
        -1.5 - subP * 1.0 + my * 0.3,
        12 + subP * 2
      );
      targetLook.set(1.5 + mx * 0.2, my * 0.2, 0);
    } else if (p < 0.52) {
      // Services: centered on 3D service objects
      const subP = (p - 0.35) / (0.52 - 0.35);
      targetPos.set(
        2.5 + mx * 0.5,
        -1.0 - subP * 0.5 + my * 0.3,
        9
      );
      targetLook.set(2.5 + mx * 0.3, my * 0.2, 0);
    } else if (p < 0.68) {
      // Portfolio: wide expansive
      const subP = (p - 0.52) / (0.68 - 0.52);
      targetPos.set(
        mx * 0.8,
        -0.5 - subP * 1.0 + my * 0.4,
        14
      );
      targetLook.set(mx * 0.4, my * 0.2, 0);
    } else if (p < 0.82) {
      // Process: focus on morphing particles
      const subP = (p - 0.68) / (0.82 - 0.68);
      targetPos.set(
        1.5 + mx * 0.6,
        -0.5 - subP * 0.8 + my * 0.3,
        10
      );
      targetLook.set(1.5 + mx * 0.2, my * 0.2, 0);
    } else if (p < 0.92) {
      // Metrics: angled topographic
      const subP = (p - 0.82) / (0.92 - 0.82);
      targetPos.set(
        mx * 0.5,
        2 - subP * 1.0 + my * 0.3,
        12
      );
      targetLook.set(mx * 0.3, -1 + my * 0.2, 0);
    } else {
      // Testimonials & Footer: deep terrain cinema
      const subP = (p - 0.92) / (1.0 - 0.92);
      targetPos.set(
        mx * 0.4,
        3.5 - subP * 2.0 + my * 0.3,
        13 - subP * 2
      );
      targetLook.set(mx * 0.2, -0.5 + my * 0.2, 0);
    }

    // Ultra-smooth camera with higher damping for buttery feel
    const speed = Math.min(delta * 2.8, 1);
    currentPos.current.lerp(targetPos, speed);
    currentLookAt.current.lerp(targetLook, speed * 1.1);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
