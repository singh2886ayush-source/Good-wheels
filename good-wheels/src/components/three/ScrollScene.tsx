"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { PorscheModel } from "./PorscheModel";

interface Keyframe {
  p: number;
  camPos: [number, number, number];
  lookAt: [number, number, number];
  carRotY: number;
  carPosZ: number;
  interiorGlow: number;
  redRingOpacity: number;
  plinthOpacity: number;
  techRingOpacity: number;
  fov: number;
}

const KEYFRAMES: Keyframe[] = [
  // Hero — dramatic low 3/4 front showcase
  {
    p: 0.0,
    camPos: [3.9, 1.38, 4.95],
    lookAt: [0, 0.56, 0.05],
    carRotY: -0.22,
    carPosZ: 0,
    interiorGlow: 0.25,
    redRingOpacity: 0.22,
    plinthOpacity: 0.28,
    techRingOpacity: 0.0,
    fov: 35,
  },
  // Section 1a — Exterior pure side sweep
  {
    p: 0.22,
    camPos: [5.55, 1.25, 0.45],
    lookAt: [0, 0.54, 0],
    carRotY: 0.08,
    carPosZ: 0,
    interiorGlow: 0.28,
    redRingOpacity: 0.3,
    plinthOpacity: 0.22,
    techRingOpacity: 0.15,
    fov: 33,
  },
  // Section 1b — Exterior rear 3/4 light bar reveal
  {
    p: 0.36,
    camPos: [3.35, 1.18, -4.55],
    lookAt: [0, 0.58, -0.35],
    carRotY: -0.28,
    carPosZ: 0,
    interiorGlow: 0.3,
    redRingOpacity: 0.42,
    plinthOpacity: 0.2,
    techRingOpacity: 0.25,
    fov: 34,
  },
  // Section 2 — Engineering tight front wheel/caliper & aero intake sweep
  {
    p: 0.52,
    camPos: [2.52, 0.68, 2.32],
    lookAt: [0.35, 0.44, 0.85],
    carRotY: 0.15,
    carPosZ: 0,
    interiorGlow: 0.35,
    redRingOpacity: 0.48,
    plinthOpacity: 0.12,
    techRingOpacity: 0.92,
    fov: 32,
  },
  // Section 3 — Interior cockpit immersion (peering smoothly into cabin)
  {
    p: 0.68,
    camPos: [-0.36, 1.04, -0.58],
    lookAt: [-0.28, 0.68, 0.58],
    carRotY: 0.0,
    carPosZ: 0,
    interiorGlow: 1.0,
    redRingOpacity: 0.18,
    plinthOpacity: 0.08,
    techRingOpacity: 0.2,
    fov: 44,
  },
  // Section 4 — Performance kinetic rear-low tracking shot
  {
    p: 0.84,
    camPos: [-4.25, 0.92, 3.65],
    lookAt: [0, 0.5, -0.15],
    carRotY: 0.26,
    carPosZ: 0.15,
    interiorGlow: 0.38,
    redRingOpacity: 0.95,
    plinthOpacity: 0.22,
    techRingOpacity: 0.65,
    fov: 36,
  },
  // Section 5 — Grand Reveal illuminated luxury showroom plinth
  {
    p: 1.0,
    camPos: [4.65, 2.05, 5.1],
    lookAt: [0, 0.52, 0],
    carRotY: -0.35,
    carPosZ: 0,
    interiorGlow: 0.48,
    redRingOpacity: 0.68,
    plinthOpacity: 0.95,
    techRingOpacity: 0.28,
    fov: 36,
  },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function sampleKeyframes(p: number) {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const k0 = KEYFRAMES[i];
    const k1 = KEYFRAMES[i + 1];
    if (clamped >= k0.p && clamped <= k1.p) {
      const local = (clamped - k0.p) / (k1.p - k0.p);
      // Smooth cubic ease for cinema transitions
      const t = local * local * (3 - 2 * local);
      return {
        camPos: [
          lerp(k0.camPos[0], k1.camPos[0], t),
          lerp(k0.camPos[1], k1.camPos[1], t),
          lerp(k0.camPos[2], k1.camPos[2], t),
        ] as [number, number, number],
        lookAt: [
          lerp(k0.lookAt[0], k1.lookAt[0], t),
          lerp(k0.lookAt[1], k1.lookAt[1], t),
          lerp(k0.lookAt[2], k1.lookAt[2], t),
        ] as [number, number, number],
        carRotY: lerp(k0.carRotY, k1.carRotY, t),
        carPosZ: lerp(k0.carPosZ, k1.carPosZ, t),
        interiorGlow: lerp(k0.interiorGlow, k1.interiorGlow, t),
        redRingOpacity: lerp(k0.redRingOpacity, k1.redRingOpacity, t),
        plinthOpacity: lerp(k0.plinthOpacity, k1.plinthOpacity, t),
        techRingOpacity: lerp(k0.techRingOpacity, k1.techRingOpacity, t),
        fov: lerp(k0.fov, k1.fov, t),
      };
    }
  }
  return KEYFRAMES[KEYFRAMES.length - 1];
}

function ShowroomRig({
  progressRef,
  onReady,
}: {
  progressRef: React.MutableRefObject<number>;
  onReady?: () => void;
}) {
  const { camera } = useThree();
  const smoothP = useRef(0);
  const wheelSpinRef = useRef(0);
  const carGroupRef = useRef<THREE.Group>(null);
  const curLookAt = useRef(new THREE.Vector3(0, 0.56, 0.05));
  const targetLookAt = useRef(new THREE.Vector3());
  const targetCamPos = useRef(new THREE.Vector3());
  const readyFired = useRef(false);

  const redRingMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const plinthRingMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const overheadRingMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const techRingMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const interiorGlowRef = useRef(0.25);

  const gridLinesGeo = useMemo(() => {
    const pts: number[] = [];
    for (let i = -8; i <= 8; i++) {
      pts.push(i * 1.15, 0.004, -9, i * 1.15, 0.004, 9);
      pts.push(-9, 0.004, i * 1.15, 9, 0.004, i * 1.15);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);

  useEffect(() => {
    if (!readyFired.current && onReady) {
      readyFired.current = true;
      onReady();
    }
  }, [onReady]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-5.8 * dt);

    smoothP.current += (progressRef.current - smoothP.current) * damp;
    const kf = sampleKeyframes(smoothP.current);

    // Subtle organic breathing drift on hero (dampens as user enters cabin)
    const breatheWeight = 1 - Math.max(0, 1 - Math.abs(smoothP.current - 0.68) * 6);
    const t = state.clock.elapsedTime;
    const swayX = Math.sin(t * 0.35) * 0.09 * breatheWeight;
    const swayY = Math.sin(t * 0.5) * 0.03 * breatheWeight;

    targetCamPos.current.set(
      kf.camPos[0] + swayX,
      kf.camPos[1] + swayY,
      kf.camPos[2]
    );
    camera.position.lerp(targetCamPos.current, damp);

    targetLookAt.current.set(kf.lookAt[0], kf.lookAt[1], kf.lookAt[2]);
    curLookAt.current.lerp(targetLookAt.current, damp);
    camera.lookAt(curLookAt.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov += (kf.fov - camera.fov) * damp;
      camera.updateProjectionMatrix();
    }

    if (carGroupRef.current) {
      carGroupRef.current.rotation.y +=
        (kf.carRotY - carGroupRef.current.rotation.y) * damp;
      carGroupRef.current.position.z +=
        (kf.carPosZ - carGroupRef.current.position.z) * damp;
    }

    // Spin wheels smoothly based on scroll position + subtle momentum in Performance section
    wheelSpinRef.current = smoothP.current * 14 + (smoothP.current > 0.72 && smoothP.current < 0.88 ? t * 2.4 : 0);

    interiorGlowRef.current = kf.interiorGlow;
    if (redRingMatRef.current) {
      redRingMatRef.current.opacity = kf.redRingOpacity * 0.8;
    }
    if (plinthRingMatRef.current) {
      plinthRingMatRef.current.opacity = kf.plinthOpacity * 0.7;
    }
    if (overheadRingMatRef.current) {
      overheadRingMatRef.current.opacity = kf.plinthOpacity * 0.85;
    }
    if (techRingMatRef.current) {
      techRingMatRef.current.opacity = kf.techRingOpacity * 0.45;
    }
  });

  return (
    <>
      <color attach="background" args={["#050506"]} />
      <fog attach="fog" args={["#050506", 7.5, 22]} />

      {/* Procedural Studio Softbox Environment (zero external HDR fetches) */}
      <Environment resolution={256} frames={1} environmentIntensity={0.95}>
        <Lightformer
          form="rect"
          intensity={3.6}
          position={[0, 6.2, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[14, 2.2, 1]}
          color="#f4f7fc"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[0, 5.4, 3.8]}
          rotation={[Math.PI / 2.2, 0, 0]}
          scale={[11, 0.9, 1]}
          color="#e8edf5"
        />
        <Lightformer
          form="rect"
          intensity={2.1}
          position={[-7, 2.6, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[10, 1.4, 1]}
          color="#dce3f0"
        />
        <Lightformer
          form="rect"
          intensity={1.9}
          position={[7, 2.4, -1]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[10, 1.2, 1]}
          color="#eef2f8"
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          position={[0, 1.4, -8]}
          scale={[12, 0.65, 1]}
          color="#d5001c"
        />
      </Environment>

      {/* Studio Key, Rim, & Subtle Red Accent Lights */}
      <ambientLight intensity={0.28} />
      <directionalLight
        position={[5.5, 7.5, 5]}
        intensity={1.55}
        color="#f5f8fc"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-6, 3.5, -4]} intensity={0.85} color="#cbd4e2" />
      <spotLight
        position={[0, 6.5, 0.5]}
        angle={0.55}
        penumbra={0.85}
        intensity={24}
        color="#ffffff"
      />
      <pointLight position={[0, 1.3, -4.6]} intensity={5.2} distance={10} color="#d5001c" />

      {/* Hero Porsche 911 Sculpted 3D Model */}
      <PorscheModel
        paintHex="#c0c6ce"
        paintMetalness={0.9}
        paintRoughness={0.14}
        wheelStyle="centerlock"
        wheelHex="#d4d8df"
        caliperHex="#d5001c"
        interiorHex="#141418"
        interiorAccentHex="#d5001c"
        trim="turbo-s"
        headlightsOn
        interiorGlow={0.85}
        wheelSpinRef={wheelSpinRef}
        bodyGroupRef={carGroupRef}
      />

      {/* Glossy Obsidian Showroom Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial color="#070709" metalness={0.86} roughness={0.24} />
      </mesh>

      <ContactShadows
        position={[0, 0.008, 0]}
        opacity={0.72}
        scale={11}
        blur={1.8}
        far={3.5}
        color="#000000"
      />

      {/* Racing Red Ambient Horizon Halo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.009, 0]}>
        <ringGeometry args={[2.95, 3.01, 96]} />
        <meshBasicMaterial
          ref={redRingMatRef}
          color="#d5001c"
          transparent
          opacity={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Grand Reveal Showroom Plinth Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.011, 0]}>
        <ringGeometry args={[3.45, 3.51, 96]} />
        <meshBasicMaterial
          ref={plinthRingMatRef}
          color="#e8ecf2"
          transparent
          opacity={0.25}
        />
      </mesh>

      {/* Overhead Architectural Crown Light Ring (visible on Grand Reveal) */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.1, 0]}>
        <torusGeometry args={[3.45, 0.028, 12, 96]} />
        <meshBasicMaterial
          ref={overheadRingMatRef}
          color="#f4f7fc"
          transparent
          opacity={0.25}
          toneMapped={false}
        />
      </mesh>

      {/* Engineering Technical Bay Subtle Floor Grid */}
      <lineSegments geometry={gridLinesGeo}>
        <lineBasicMaterial
          ref={techRingMatRef}
          color="#9ba3b2"
          transparent
          opacity={0}
        />
      </lineSegments>
    </>
  );
}

export default function ScrollScene({
  progressRef,
  onReady,
}: {
  progressRef: React.MutableRefObject<number>;
  onReady?: () => void;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
        powerPreference: "high-performance",
      }}
      camera={{ position: [3.9, 1.38, 4.95], fov: 35, near: 0.1, far: 60 }}
      className="h-full w-full"
    >
      <ShowroomRig progressRef={progressRef} onReady={onReady} />
    </Canvas>
  );
}
