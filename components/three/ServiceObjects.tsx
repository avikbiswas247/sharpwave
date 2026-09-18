"use client";

import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { globalScrollState } from "@/lib/hooks/useScrollProgress";

export function ServiceObjects() {
  const groupRef = useRef<THREE.Group>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const icosahedronRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const particleSphereRef = useRef<THREE.Points>(null);

  // Generate particle coordinates for AI solutions sphere
  const particlePoints = useMemo(() => {
    const count = 400;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cyan = new THREE.Color("#00F5D4");
    const white = new THREE.Color("#FFFFFF");

    for (let i = 0; i < count; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.3 + (Math.random() - 0.5) * 0.2;

      const sinPhi = Math.sin(phi);
      positions[i * 3] = r * sinPhi * Math.cos(theta);
      positions[i * 3 + 1] = r * sinPhi * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const col = Math.random() < 0.3 ? cyan : white;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    return { positions, colors };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const p = globalScrollState.progress;
    // Active in Services section (0.30 - 0.58)
    const isServicesActive = p >= 0.28 && p <= 0.60;
    groupRef.current.visible = isServicesActive;
    if (!isServicesActive) return;

    const activeIdx = globalScrollState.activeServiceIndex;
    const time = state.clock.getElapsedTime();

    // Position group toward center/right of viewport
    groupRef.current.position.x = 2.0 + globalScrollState.mouseX * 0.4;
    groupRef.current.position.y = 0.0 + globalScrollState.mouseY * 0.3;
    groupRef.current.position.z = 0;

    // Helper to animate each service object
    const updateObject = (
      mesh: THREE.Object3D | null,
      idx: number,
      rotSpeedX: number,
      rotSpeedY: number
    ) => {
      if (!mesh) return;
      const isActive = activeIdx === idx;
      const targetScale = isActive ? 1.35 : 0.85;
      const currentScale = mesh.scale.x;
      const newScale = THREE.MathUtils.damp(currentScale, targetScale, 4, delta);
      mesh.scale.set(newScale, newScale, newScale);

      mesh.rotation.x += delta * (isActive ? rotSpeedX * 2.2 : rotSpeedX);
      mesh.rotation.y += delta * (isActive ? rotSpeedY * 2.2 : rotSpeedY);

      // Only show the currently active or hovered service object with cross-fade
      mesh.visible = true;
    };

    updateObject(cubeRef.current, 0, 0.4, 0.6);
    updateObject(icosahedronRef.current, 1, 0.3, 0.5);
    updateObject(torusRef.current, 2, 0.5, 0.4);
    updateObject(particleSphereRef.current, 3, 0.2, 0.3);

    // Fade between active objects
    if (cubeRef.current) cubeRef.current.visible = activeIdx === 0;
    if (icosahedronRef.current) icosahedronRef.current.visible = activeIdx === 1;
    if (torusRef.current) torusRef.current.visible = activeIdx === 2;
    if (particleSphereRef.current) particleSphereRef.current.visible = activeIdx === 3;
  });

  return (
    <group ref={groupRef} position={[2.0, 0, 0]}>
      {/* 01 Development: Architectural Box Structure */}
      <mesh ref={cubeRef}>
        <boxGeometry args={[2.0, 2.0, 2.0]} />
        <meshStandardMaterial
          metalness={0.9}
          roughness={0.15}
          color="#161616"
          emissive="#00F5D4"
          emissiveIntensity={0.2}
          wireframe
        />
      </mesh>

      {/* 02 Branding: Wireframe Icosahedron */}
      <mesh ref={icosahedronRef} visible={false}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          wireframe
          color="#00F5D4"
          emissive="#00F5D4"
          emissiveIntensity={0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* 03 Motion: Torus */}
      <mesh ref={torusRef} visible={false}>
        <torusGeometry args={[1.4, 0.45, 24, 48]} />
        <meshStandardMaterial
          wireframe
          color="#E0E0E0"
          emissive="#00F5D4"
          emissiveIntensity={0.25}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* 04 AI Solutions: Particle Sphere */}
      <points ref={particleSphereRef} visible={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePoints.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particlePoints.colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>
    </group>
  );
}
