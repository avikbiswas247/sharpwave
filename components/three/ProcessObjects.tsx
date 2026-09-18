"use client";

import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";

const NUM_PARTICLES = 360;

export function ProcessObjects() {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);

  // Precompute coordinate sets for the 4 stages
  const { stage1Loose, stage2Icosa, stage3Cube, stage4Burst, colors } = useMemo(() => {
    const s1 = new Float32Array(NUM_PARTICLES * 3);
    const s2 = new Float32Array(NUM_PARTICLES * 3);
    const s3 = new Float32Array(NUM_PARTICLES * 3);
    const s4 = new Float32Array(NUM_PARTICLES * 3);
    const cols = new Float32Array(NUM_PARTICLES * 3);

    const cyan = new THREE.Color("#00F5D4");
    const white = new THREE.Color("#E5E5E5");
    const dark = new THREE.Color("#555555");

    // Stage 1: Loose floating cloud
    for (let i = 0; i < NUM_PARTICLES; i++) {
      s1[i * 3] = (Math.random() - 0.5) * 5;
      s1[i * 3 + 1] = (Math.random() - 0.5) * 5;
      s1[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }

    // Stage 2: Spherical/Icosahedral shell
    for (let i = 0; i < NUM_PARTICLES; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.6;
      s2[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      s2[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      s2[i * 3 + 2] = r * Math.cos(phi);
    }

    // Stage 3: Cube surface lattice
    const perFace = Math.floor(NUM_PARTICLES / 6);
    let pIdx = 0;
    const side = 1.3;
    for (let face = 0; face < 6; face++) {
      for (let j = 0; j < perFace && pIdx < NUM_PARTICLES; j++) {
        const u = (Math.random() - 0.5) * side * 2;
        const v = (Math.random() - 0.5) * side * 2;
        if (face === 0) { s3[pIdx * 3] = side; s3[pIdx * 3 + 1] = u; s3[pIdx * 3 + 2] = v; }
        else if (face === 1) { s3[pIdx * 3] = -side; s3[pIdx * 3 + 1] = u; s3[pIdx * 3 + 2] = v; }
        else if (face === 2) { s3[pIdx * 3] = u; s3[pIdx * 3 + 1] = side; s3[pIdx * 3 + 2] = v; }
        else if (face === 3) { s3[pIdx * 3] = u; s3[pIdx * 3 + 1] = -side; s3[pIdx * 3 + 2] = v; }
        else if (face === 4) { s3[pIdx * 3] = u; s3[pIdx * 3 + 1] = v; s3[pIdx * 3 + 2] = side; }
        else { s3[pIdx * 3] = u; s3[pIdx * 3 + 1] = v; s3[pIdx * 3 + 2] = -side; }
        pIdx++;
      }
    }
    while (pIdx < NUM_PARTICLES) {
      s3[pIdx * 3] = (Math.random() - 0.5) * side * 2;
      s3[pIdx * 3 + 1] = (Math.random() - 0.5) * side * 2;
      s3[pIdx * 3 + 2] = (Math.random() - 0.5) * side * 2;
      pIdx++;
    }

    // Stage 4: High-velocity particle explosion burst
    for (let i = 0; i < NUM_PARTICLES; i++) {
      const dir = new THREE.Vector3(s3[i * 3], s3[i * 3 + 1], s3[i * 3 + 2]).normalize();
      const dist = 3.5 + Math.random() * 4.5;
      s4[i * 3] = dir.x * dist;
      s4[i * 3 + 1] = dir.y * dist;
      s4[i * 3 + 2] = dir.z * dist;

      // Colors
      const c = Math.random() < 0.35 ? cyan : (Math.random() < 0.5 ? white : dark);
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }

    return {
      stage1Loose: s1,
      stage2Icosa: s2,
      stage3Cube: s3,
      stage4Burst: s4,
      colors: cols,
    };
  }, []);

  const dynamicPositions = useMemo(() => new Float32Array(NUM_PARTICLES * 3), []);

  useFrame((state, delta) => {
    if (!pointsRef.current || !groupRef.current) return;

    const p = globalScrollState.progress;
    // Active in Process section (0.60 - 0.85)
    const isProcessActive = p >= 0.58 && p <= 0.86;
    groupRef.current.visible = isProcessActive;
    if (!isProcessActive) return;

    const time = state.clock.getElapsedTime();

    // Rotate group
    groupRef.current.rotation.y = time * 0.2 + globalScrollState.mouseX * 0.3;
    groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.2 + globalScrollState.mouseY * 0.2;
    groupRef.current.position.x = 1.8;
    groupRef.current.position.y = 0;

    // Determine stage morph interpolation:
    // Process section is mapped in range [0.62, 0.82]
    const localP = THREE.MathUtils.clamp((p - 0.62) / (0.82 - 0.62), 0, 1);
    // localP ranges 0.0 -> 1.0 (subdivided into 3 transitions: 0->1, 1->2, 2->3)
    const stageVal = localP * 3; // 0.0 to 3.0

    const posAttr = pointsRef.current.geometry.attributes.position;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < NUM_PARTICLES; i++) {
      const i3 = i * 3;
      let targetX = 0;
      let targetY = 0;
      let targetZ = 0;

      if (stageVal < 1.0) {
        // Stage 1 (Loose) -> Stage 2 (Icosahedron)
        const t = stageVal;
        targetX = THREE.MathUtils.lerp(stage1Loose[i3], stage2Icosa[i3], t);
        targetY = THREE.MathUtils.lerp(stage1Loose[i3 + 1], stage2Icosa[i3 + 1], t);
        targetZ = THREE.MathUtils.lerp(stage1Loose[i3 + 2], stage2Icosa[i3 + 2], t);
      } else if (stageVal < 2.0) {
        // Stage 2 (Icosahedron) -> Stage 3 (Cube)
        const t = stageVal - 1.0;
        targetX = THREE.MathUtils.lerp(stage2Icosa[i3], stage3Cube[i3], t);
        targetY = THREE.MathUtils.lerp(stage2Icosa[i3 + 1], stage3Cube[i3 + 1], t);
        targetZ = THREE.MathUtils.lerp(stage2Icosa[i3 + 2], stage3Cube[i3 + 2], t);
      } else {
        // Stage 3 (Cube) -> Stage 4 (Burst)
        const t = stageVal - 2.0;
        targetX = THREE.MathUtils.lerp(stage3Cube[i3], stage4Burst[i3], t);
        targetY = THREE.MathUtils.lerp(stage3Cube[i3 + 1], stage4Burst[i3 + 1], t);
        targetZ = THREE.MathUtils.lerp(stage3Cube[i3 + 2], stage4Burst[i3 + 2], t);
      }

      // Add gentle floating noise
      const floatNoise = Math.sin(time * 2 + i) * 0.05;

      array[i3] = THREE.MathUtils.damp(array[i3] || targetX, targetX + floatNoise, 6, delta);
      array[i3 + 1] = THREE.MathUtils.damp(array[i3 + 1] || targetY, targetY + floatNoise, 6, delta);
      array[i3 + 2] = THREE.MathUtils.damp(array[i3 + 2] || targetZ, targetZ + floatNoise, 6, delta);
    }

    posAttr.needsUpdate = true;
  });

  return (
    <group ref={groupRef} position={[1.8, 0, 0]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dynamicPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
