"use client";

import React, { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { PorscheModel } from "./PorscheModel";
import type {
  CaliperOption,
  InteriorOption,
  PaintOption,
  TrimOption,
  WheelOption,
} from "@/data/vehicles";

export default function ConfiguratorScene({
  paint,
  wheel,
  interior,
  trim,
  caliper,
  viewMode,
}: {
  paint: PaintOption;
  wheel: WheelOption;
  interior: InteriorOption;
  trim: TrimOption;
  caliper: CaliperOption;
  viewMode: "exterior" | "interior";
}) {
  const spinRef = useRef(0);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.18,
      }}
      camera={{
        position: viewMode === "interior" ? [-0.35, 1.05, -0.5] : [4.15, 1.5, 4.65],
        fov: viewMode === "interior" ? 48 : 34,
        near: 0.1,
        far: 60,
      }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <color attach="background" args={["#070709"]} />
      <fog attach="fog" args={["#070709", 9, 24]} />

      <Environment resolution={256} frames={1} environmentIntensity={1.0}>
        <Lightformer
          form="rect"
          intensity={3.6}
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[14, 2.2, 1]}
          color="#f4f7fc"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[-6, 2.5, 3]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[10, 1.4, 1]}
          color="#dbe4f2"
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          position={[6, 2.5, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[10, 1.3, 1]}
          color="#f0f4fa"
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[0, 1.2, -7]}
          scale={[11, 0.7, 1]}
          color="#d5001c"
        />
      </Environment>

      <ambientLight intensity={0.34} />
      <directionalLight position={[5, 8, 5]} intensity={1.6} color="#ffffff" castShadow />
      <directionalLight position={[-5, 3.5, -5]} intensity={0.95} color="#cbd4e4" />
      <pointLight position={[0, 1.5, -4.5]} intensity={4.5} distance={10} color="#d5001c" />

      <PorscheModel
        paintHex={paint.hex}
        paintMetalness={paint.metalness}
        paintRoughness={paint.roughness}
        wheelStyle={wheel.spokes}
        wheelHex={wheel.finishHex}
        caliperHex={caliper.hex}
        interiorHex={interior.seatHex}
        interiorAccentHex={interior.accentHex}
        trim={trim.id}
        headlightsOn
        interiorGlow={viewMode === "interior" ? 1.0 : 0.35}
        wheelSpinRef={spinRef}
      />

      {/* Configurator Turntable */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[42, 42]} />
        <meshStandardMaterial color="#08080b" metalness={0.82} roughness={0.26} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.009, 0]}>
        <ringGeometry args={[2.9, 2.945, 96]} />
        <meshBasicMaterial color="#d5001c" transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}>
        <ringGeometry args={[3.35, 3.38, 96]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
      </mesh>

      <ContactShadows position={[0, 0.007, 0]} opacity={0.7} scale={10} blur={1.7} far={3} />

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={viewMode === "interior" ? 0.45 : 3.2}
        maxDistance={viewMode === "interior" ? 2.1 : 8.5}
        minPolarAngle={0.28}
        maxPolarAngle={Math.PI / 2 - 0.04}
        target={viewMode === "interior" ? [-0.26, 0.68, 0.56] : [0, 0.54, 0]}
        autoRotate={viewMode === "exterior"}
        autoRotateSpeed={0.55}
      />
    </Canvas>
  );
}
