"use client";

import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";

const SEGS_X = 100;
const SEGS_Y = 100;
const WIDTH = 32;
const HEIGHT = 32;

export function FooterTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geomRef = useRef<THREE.PlaneGeometry>(null);

  const { originalPositions, colors } = useMemo(() => {
    const total = (SEGS_X + 1) * (SEGS_Y + 1);
    const pos = new Float32Array(total * 3);
    const cols = new Float32Array(total * 3);

    const cyan = new THREE.Color("#00F5D4");
    const dark = new THREE.Color("#0A0A0A");
    const mid = new THREE.Color("#181818");

    let idx = 0;
    for (let j = 0; j <= SEGS_Y; j++) {
      for (let i = 0; i <= SEGS_X; i++) {
        const x = (i / SEGS_X - 0.5) * WIDTH;
        const y = (j / SEGS_Y - 0.5) * HEIGHT;

        pos[idx * 3] = x;
        pos[idx * 3 + 1] = y;
        pos[idx * 3 + 2] = 0;

        // Mountain crests get cyan highlights
        const distCenter = Math.sqrt(x * x + y * y);
        if (Math.abs(x) > 4 && Math.random() < 0.12) {
          cols[idx * 3] = cyan.r;
          cols[idx * 3 + 1] = cyan.g;
          cols[idx * 3 + 2] = cyan.b;
        } else {
          cols[idx * 3] = THREE.MathUtils.lerp(dark.r, mid.r, Math.random());
          cols[idx * 3 + 1] = THREE.MathUtils.lerp(dark.g, mid.g, Math.random());
          cols[idx * 3 + 2] = THREE.MathUtils.lerp(dark.b, mid.b, Math.random());
        }

        idx++;
      }
    }

    return { originalPositions: pos, colors: cols };
  }, []);

  useEffect(() => {
    if (!geomRef.current) return;
    geomRef.current.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  }, [colors]);

  useFrame((state, delta) => {
    if (!geomRef.current || !meshRef.current) return;

    const p = globalScrollState.progress;
    // Active in lower section (0.75 to 1.00)
    const isTerrainActive = p >= 0.72;
    meshRef.current.visible = isTerrainActive;
    if (!isTerrainActive) return;

    const time = state.clock.getElapsedTime() * 0.5;
    const posAttr = geomRef.current.attributes.position;
    const positions = posAttr.array as Float32Array;
    const total = (SEGS_X + 1) * (SEGS_Y + 1);

    // Height elevation increases towards footer
    const terrainRise = THREE.MathUtils.clamp((p - 0.75) / 0.25, 0, 1);

    for (let i = 0; i < total; i++) {
      const x = originalPositions[i * 3];
      const y = originalPositions[i * 3 + 1];

      // Topographic mountain ridges + wave hybrid
      const ridge1 = Math.sin(x * 0.35 + time * 0.8) * Math.cos(y * 0.35);
      const ridge2 = Math.sin(Math.sqrt(x * x + y * y) * 0.4 - time * 0.6) * 1.2;
      const mountain = (Math.sin(x * 0.2) + Math.cos(y * 0.2)) * 1.8;

      const z = (ridge1 + ridge2 + mountain) * (0.8 + terrainRise * 0.8);
      positions[i * 3 + 2] = z;
    }

    posAttr.needsUpdate = true;

    // Position terrain
    meshRef.current.position.y = -3.5 + terrainRise * 0.8;
    meshRef.current.position.z = -2;
    meshRef.current.rotation.x = -Math.PI / 2.3;
  });

  return (
    <mesh ref={meshRef} position={[0, -3.5, -2]} rotation={[-Math.PI / 2.3, 0, 0]}>
      <planeGeometry
        ref={geomRef}
        args={[WIDTH, HEIGHT, SEGS_X, SEGS_Y]}
      />
      <meshStandardMaterial
        wireframe
        vertexColors
        transparent
        opacity={0.28}
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}
