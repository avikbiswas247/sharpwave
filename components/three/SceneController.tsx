"use client";

import { HeroCube } from "./HeroCube";
import { WaveField } from "./WaveField";
import { CubeField } from "./CubeField";
import { ServiceObjects } from "./ServiceObjects";
import { ProcessObjects } from "./ProcessObjects";
import { FooterTerrain } from "./FooterTerrain";

export function SceneController() {
  return (
    <group name="SharpWaveMasterScene">
      {/* 0.00 - 0.25: Hero Section Monolithic Assembling Cube */}
      <HeroCube />

      {/* Persistent computational wave field */}
      <WaveField />

      {/* 0.15 - 0.45: About Section Rising Abstract Cube Field */}
      <CubeField />

      {/* 0.28 - 0.60: Services Section Interactive Geometric Objects */}
      <ServiceObjects />

      {/* 0.58 - 0.86: Process Section Morphing Particles/Geometry */}
      <ProcessObjects />

      {/* 0.72 - 1.00: Bottom Topographic Mountains / Terrain */}
      <FooterTerrain />
    </group>
  );
}
