"use client";

import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";

const GRID_SIZE = 8;
const TOTAL_CUBES = GRID_SIZE * GRID_SIZE * GRID_SIZE; // 512
const CUBE_SIZE = 0.24;
const SPACING = 0.38;

export function HeroCube() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const innerLightRef = useRef<THREE.PointLight>(null);
  const animProgress = useRef({ assemble: 0, scale: 1, opacity: 1 });

  // Compute base grid positions and randomized disassembled offset positions
  const { basePositions, scatterOffsets, cyanIndices } = useMemo(() => {
    const base: THREE.Vector3[] = [];
    const scatter: THREE.Vector3[] = [];
    const cyanSet = new Set<number>();

    const offset = ((GRID_SIZE - 1) * SPACING) / 2;

    let index = 0;
    for (let x = 0; x < GRID_SIZE; x++) {
      for (let y = 0; y < GRID_SIZE; y++) {
        for (let z = 0; z < GRID_SIZE; z++) {
          const posX = x * SPACING - offset;
          const posY = y * SPACING - offset;
          const posZ = z * SPACING - offset;
          base.push(new THREE.Vector3(posX, posY, posZ));

          // Scattered initial coordinates with explosive geometric dispersal
          const dir = new THREE.Vector3(posX, posY, posZ).normalize();
          const dist = 3.5 + Math.random() * 4.0;
          scatter.push(
            new THREE.Vector3(
              dir.x * dist + (Math.random() - 0.5) * 2,
              dir.y * dist + (Math.random() - 0.5) * 2,
              dir.z * dist + (Math.random() - 0.5) * 2
            )
          );

          // Select ~12% of cubes for vibrant cyan highlights (edges and accent vertices)
          const isEdge =
            (x === 0 || x === GRID_SIZE - 1 ? 1 : 0) +
            (y === 0 || y === GRID_SIZE - 1 ? 1 : 0) +
            (z === 0 || z === GRID_SIZE - 1 ? 1 : 0) >= 2;
          if (isEdge && Math.random() < 0.35) {
            cyanSet.add(index);
          } else if (Math.random() < 0.08) {
            cyanSet.add(index);
          }

          index++;
        }
      }
    }

    return { basePositions: base, scatterOffsets: scatter, cyanIndices: cyanSet };
  }, []);

  // Initialize instance colors and matrices
  useEffect(() => {
    if (!meshRef.current) return;
    const mesh = meshRef.current;
    const dummy = new THREE.Object3D();
    const darkColor = new THREE.Color("#141418");
    // HDR Cyan color multiplier to activate tasteful bloom without overexposure
    const cyanColor = new THREE.Color("#00F5D4").multiplyScalar(1.45);

    for (let i = 0; i < TOTAL_CUBES; i++) {
      dummy.position.copy(scatterOffsets[i]);
      dummy.scale.set(0.01, 0.01, 0.01);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      if (cyanIndices.has(i)) {
        mesh.setColorAt(i, cyanColor);
      } else {
        mesh.setColorAt(i, darkColor);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    // GSAP cinematic assembly timeline
    const ctx = gsap.context(() => {
      gsap.to(animProgress.current, {
        assemble: 1,
        duration: 2.2,
        delay: 0.4,
        ease: "power3.out",
      });
    });

    return () => ctx.revert();
  }, [basePositions, scatterOffsets, cyanIndices]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    if (!meshRef.current || !groupRef.current) return;

    const p = globalScrollState.progress;
    const assemble = animProgress.current.assemble;

    // Visible mainly in Hero section (progress 0.0 to 0.22)
    const isHeroActive = p < 0.25;
    groupRef.current.visible = isHeroActive;
    if (!isHeroActive) return;

    // Soft pulsing inner light
    if (innerLightRef.current) {
      const time = state.clock.getElapsedTime();
      innerLightRef.current.intensity = 1.8 + Math.sin(time * 2.2) * 0.4;
    }

    // Scroll fade & shrink
    const scrollFactor = Math.max(0, 1 - p / 0.2);
    animProgress.current.scale = scrollFactor;

    // Subtle continuous rotation + slight mouse tracking
    groupRef.current.rotation.y += delta * 0.15;
    groupRef.current.rotation.x = THREE.MathUtils.damp(
      groupRef.current.rotation.x,
      0.35 + globalScrollState.mouseY * 0.25,
      2,
      delta
    );
    groupRef.current.rotation.z = THREE.MathUtils.damp(
      groupRef.current.rotation.z,
      globalScrollState.mouseX * 0.15,
      2,
      delta
    );

    // Position in hero composition (positioned slightly to the right/center)
    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      1.8 + globalScrollState.mouseX * 0.4,
      3,
      delta
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      0.2 - p * 4.0,
      3,
      delta
    );
    groupRef.current.position.z = THREE.MathUtils.damp(
      groupRef.current.position.z,
      -p * 6.0,
      3,
      delta
    );

    // Update instances
    const mesh = meshRef.current;
    const currentScale = animProgress.current.scale;

    // Interactive magnetism
    const mx = globalScrollState.mouseX;
    const my = globalScrollState.mouseY;

    for (let i = 0; i < TOTAL_CUBES; i++) {
      const basePos = basePositions[i];
      const scatPos = scatterOffsets[i];

      // Interpolate between scatter and base position
      dummy.position.lerpVectors(scatPos, basePos, assemble);

      // Micro magnetic mouse explosion effect
      const dx = basePos.x - mx * 2.0;
      const dy = basePos.y - my * 2.0;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const repulsion = Math.max(0, 1.2 - dist) * 0.4;

      if (repulsion > 0 && assemble > 0.9) {
        dummy.position.x += (dx / dist) * repulsion;
        dummy.position.y += (dy / dist) * repulsion;
        dummy.position.z += repulsion * 0.5;
      }

      // Micro breathing motion & rotation
      const breathing = Math.sin(Date.now() * 0.0015 + i * 0.05) * 0.015;
      const s = Math.max(0.001, assemble * currentScale * (1 + breathing));
      dummy.scale.set(s, s, s);

      // Rotate inner cubes slightly for kinetic feel
      if (repulsion > 0.1) {
        dummy.rotation.x += repulsion * 0.2;
        dummy.rotation.y += repulsion * 0.2;
      } else {
        dummy.rotation.set(0,0,0);
      }

      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef} position={[1.8, 0.2, 0]}>
      {/* Central inner light radiating softly through lattice grid gaps */}
      <pointLight
        ref={innerLightRef}
        position={[0, 0, 0]}
        color="#00F5D4"
        intensity={1.8}
        distance={3.8}
        decay={2}
      />
      <instancedMesh
        ref={meshRef}
        args={[undefined, undefined, TOTAL_CUBES]}
        frustumCulled={false}
      >
        <boxGeometry args={[CUBE_SIZE, CUBE_SIZE, CUBE_SIZE]} />
        <meshStandardMaterial
          metalness={0.86}
          roughness={0.2}
          color="#ffffff"
          envMapIntensity={0.9}
        />
      </instancedMesh>
    </group>
  );
}
