"use client";

import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";

const GRID_DIM = 16;
const TOTAL = GRID_DIM * GRID_DIM; // 256 cubes
const SPACING = 0.42;
const CUBE_SIZE = 0.28;

export function CubeField() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const { baseGrid, elevations, cyanSet } = useMemo(() => {
    const grid: { x: number; z: number }[] = [];
    const elev: number[] = [];
    const cyan = new Set<number>();

    const offset = ((GRID_DIM - 1) * SPACING) / 2;

    let idx = 0;
    for (let i = 0; i < GRID_DIM; i++) {
      for (let j = 0; j < GRID_DIM; j++) {
        const x = i * SPACING - offset;
        const z = j * SPACING - offset;
        grid.push({ x, z });

        // Center concentration elevation curve
        const distCenter = Math.sqrt(x * x + z * z);
        const maxDist = (GRID_DIM * SPACING) / 1.5;
        const centerFactor = Math.max(0, 1 - distCenter / maxDist);
        // Geometric stepped elevation
        const steppedHeight = Math.pow(centerFactor, 2.2) * 3.2;
        elev.push(steppedHeight);

        // Highlight top elevation cubes with cyan
        if (steppedHeight > 1.4 && Math.random() < 0.22) {
          cyan.add(idx);
        } else if (Math.random() < 0.03) {
          cyan.add(idx);
        }

        idx++;
      }
    }

    return { baseGrid: grid, elevations: elev, cyanSet: cyan };
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    const mesh = meshRef.current;
    const darkColor = new THREE.Color("#141418");
    const cyanColor = new THREE.Color("#00F5D4").multiplyScalar(1.35);

    for (let i = 0; i < TOTAL; i++) {
      if (cyanSet.has(i)) {
        mesh.setColorAt(i, cyanColor);
      } else {
        mesh.setColorAt(i, darkColor);
      }
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [cyanSet]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    if (!meshRef.current || !groupRef.current) return;

    const p = globalScrollState.progress;
    // Active in About section (0.15 - 0.42)
    const isAboutActive = p >= 0.12 && p <= 0.45;
    groupRef.current.visible = isAboutActive;
    if (!isAboutActive) return;

    // Transition factor for elevation: rises when scrolling into About
    const riseProgress = THREE.MathUtils.clamp((p - 0.15) / 0.15, 0, 1);
    const fadeProgress = THREE.MathUtils.clamp(1 - (p - 0.35) / 0.1, 0, 1);
    const activeFactor = riseProgress * fadeProgress;

    const time = state.clock.getElapsedTime();
    const mesh = meshRef.current;

    // Rotate field slowly
    groupRef.current.rotation.y = time * 0.08 + globalScrollState.mouseX * 0.2;
    groupRef.current.position.x = 2.4 + globalScrollState.mouseX * 0.3;
    groupRef.current.position.y = -0.5 + Math.sin(time * 0.8) * 0.1;
    groupRef.current.position.z = -1;

    for (let i = 0; i < TOTAL; i++) {
      const { x, z } = baseGrid[i];
      const targetHeight = elevations[i] * activeFactor;

      // Micro ripple wave across grid
      const ripple = Math.sin(time * 1.5 + Math.sqrt(x * x + z * z) * 1.5) * 0.12 * activeFactor;
      const currentY = targetHeight + ripple;

      dummy.position.set(x, currentY, z);
      const scaleY = 1 + currentY * 1.2;
      dummy.scale.set(1, scaleY, 1);

      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef} position={[2.4, -0.5, -1]} rotation={[0.4, 0, 0]}>
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, TOTAL]}
        frustumCulled={false}
      >
        <boxGeometry args={[CUBE_SIZE, CUBE_SIZE, CUBE_SIZE]} />
        <meshStandardMaterial
          metalness={0.9}
          roughness={0.2}
          color="#ffffff"
        />
      </instancedMesh>
    </group>
  );
}
