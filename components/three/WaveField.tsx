"use client";

import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";

const SEGMENTS_X = 130;
const SEGMENTS_Y = 130;
const WIDTH = 24;
const HEIGHT = 24;

export function WaveField() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometryRef = useRef<THREE.PlaneGeometry>(null);

  // Store original grid vertices
  const { originalPositions, colors } = useMemo(() => {
    const totalVertices = (SEGMENTS_X + 1) * (SEGMENTS_Y + 1);
    const orig = new Float32Array(totalVertices * 3);
    const cols = new Float32Array(totalVertices * 3);

    const cyan = new THREE.Color("#00F5D4");
    const dark = new THREE.Color("#0D0D0D");
    const midDark = new THREE.Color("#1A1A1A");

    let idx = 0;
    for (let j = 0; j <= SEGMENTS_Y; j++) {
      for (let i = 0; i <= SEGMENTS_X; i++) {
        const x = (i / SEGMENTS_X - 0.5) * WIDTH;
        const y = (j / SEGMENTS_Y - 0.5) * HEIGHT;

        orig[idx * 3] = x;
        orig[idx * 3 + 1] = y;
        orig[idx * 3 + 2] = 0;

        // Distribute cyan accents on wave crest regions
        const distCenter = Math.sqrt(x * x + y * y);
        if (distCenter < 7 && Math.random() < 0.15) {
          cols[idx * 3] = cyan.r;
          cols[idx * 3 + 1] = cyan.g;
          cols[idx * 3 + 2] = cyan.b;
        } else {
          cols[idx * 3] = THREE.MathUtils.lerp(dark.r, midDark.r, Math.random());
          cols[idx * 3 + 1] = THREE.MathUtils.lerp(dark.g, midDark.g, Math.random());
          cols[idx * 3 + 2] = THREE.MathUtils.lerp(dark.b, midDark.b, Math.random());
        }

        idx++;
      }
    }

    return { originalPositions: orig, colors: cols };
  }, []);

  useEffect(() => {
    if (!geometryRef.current) return;
    geometryRef.current.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3)
    );
  }, [colors]);

  useFrame((state) => {
    if (!geometryRef.current || !meshRef.current) return;

    const time = state.clock.getElapsedTime() * 0.7;
    const p = globalScrollState.progress;
    const mx = globalScrollState.mouseX;

    const posAttr = geometryRef.current.attributes.position;
    const positions = posAttr.array as Float32Array;
    const totalVertices = (SEGMENTS_X + 1) * (SEGMENTS_Y + 1);

    // Wave amplitude modulates slightly with scroll
    const amp = 0.85 + Math.sin(time * 0.5) * 0.15;
    const freq = 0.35;

    // Convert normalized mouse to world space roughly for ripple
    // It's a plane spanning roughly -12 to 12.
    const mouseWorldX = mx * 10;
    const mouseWorldY = globalScrollState.mouseY * 10;

    for (let i = 0; i < totalVertices; i++) {
      const x = originalPositions[i * 3];
      const y = originalPositions[i * 3 + 1];

      // Mouse ripple effect
      const dx = x - mouseWorldX;
      const dy = y - mouseWorldY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      // Create a localized bulge/ripple based on mouse proximity
      const mouseRipple = Math.max(0, 3 - dist) * Math.sin(dist * 2.0 - time * 5.0) * 0.4;

      // Mathematical multi-frequency wave formula: "Precision meets motion"
      const wave1 = Math.sin(x * freq + time * 1.2) * Math.cos(y * freq * 0.8 + time * 0.8);
      const wave2 = Math.sin((x + y) * 0.25 + time * 0.6) * 0.6;
      const wave3 = Math.cos(Math.sqrt(x * x + y * y) * 0.5 - time * 1.4) * 0.45;

      const z = (wave1 + wave2 + wave3) * amp + mouseRipple;
      positions[i * 3 + 2] = z;
    }

    posAttr.needsUpdate = true;

    // Spatial positioning in scene
    meshRef.current.position.y = -2.2 - p * 2.5;
    meshRef.current.position.z = -1.5 - p * 3.0;
    meshRef.current.rotation.x = -Math.PI / 2.6 + p * 0.3;
    meshRef.current.rotation.z = time * 0.02 + mx * 0.08;
  });

  return (
    <mesh ref={meshRef} position={[0, -2.2, -1.5]} rotation={[-Math.PI / 2.6, 0, 0]}>
      <planeGeometry
        ref={geometryRef}
        args={[WIDTH, HEIGHT, SEGMENTS_X, SEGMENTS_Y]}
      />
      <meshStandardMaterial
        wireframe
        vertexColors
        transparent
        opacity={0.32}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}
