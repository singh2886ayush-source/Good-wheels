"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface PorscheConfigProps {
  paintHex?: string;
  paintMetalness?: number;
  paintRoughness?: number;
  wheelStyle?: "twin" | "cross" | "centerlock";
  wheelHex?: string;
  caliperHex?: string;
  interiorHex?: string;
  interiorAccentHex?: string;
  trim?: "carrera" | "turbo-s" | "gt3";
  headlightsOn?: boolean;
  interiorGlow?: number;
  wheelSpinRef?: React.MutableRefObject<number>;
  bodyGroupRef?: React.RefObject<THREE.Group | null>;
}

/** Smooth Catmull-Rom-style piecewise linear+cubic sampling helper */
function sampleCurve(points: Array<[number, number]>, z: number): number {
  if (z <= points[0][0]) return points[0][1];
  if (z >= points[points.length - 1][0]) return points[points.length - 1][1];
  for (let i = 0; i < points.length - 1; i++) {
    const [z0, v0] = points[i];
    const [z1, v1] = points[i + 1];
    if (z >= z0 && z <= z1) {
      const t = (z - z0) / (z1 - z0);
      const s = t * t * (3 - 2 * t);
      return v0 + (v1 - v0) * s;
    }
  }
  return points[points.length - 1][1];
}

// Parametric Porsche 911 silhouette stations (z from -2.26 rear to +2.26 front)
const BODY_HALF_WIDTH: Array<[number, number]> = [
  [-2.26, 0.56],
  [-2.14, 0.84],
  [-1.92, 0.94],
  [-1.56, 0.985],
  [-1.22, 0.995], // wide muscular rear haunches
  [-0.82, 0.945],
  [-0.25, 0.895], // sculpted waist
  [0.35, 0.905],
  [0.9, 0.935],
  [1.22, 0.945], // front fenders
  [1.62, 0.9],
  [1.98, 0.82],
  [2.16, 0.67],
  [2.26, 0.44],
];

const BELTLINE_Y: Array<[number, number]> = [
  [-2.26, 0.68],
  [-2.08, 0.78],
  [-1.7, 0.83],
  [-1.22, 0.865], // rear haunch crest
  [-0.55, 0.855],
  [0.2, 0.825],
  [0.78, 0.785],
  [1.22, 0.745], // front wheel crest
  [1.68, 0.65],
  [2.05, 0.5],
  [2.26, 0.34],
];

const HOOD_TOP_Y: Array<[number, number]> = [
  [-2.26, 0.7],
  [-2.05, 0.82],
  [-1.72, 0.91],
  [-1.3, 1.0],
  [-0.78, 1.13],
  [-0.22, 1.265], // iconic 911 roof apex
  [0.18, 1.245],
  [0.52, 1.11], // windshield slope
  [0.82, 0.805], // cowl
  [1.25, 0.71], // recessed hood
  [1.72, 0.56],
  [2.08, 0.41],
  [2.26, 0.29],
];

const GLASS_HALF_WIDTH: Array<[number, number]> = [
  [-1.5, 0.42],
  [-1.15, 0.62],
  [-0.65, 0.68],
  [-0.1, 0.665],
  [0.35, 0.63],
  [0.74, 0.68],
  [0.82, 0.58],
];

function createWheelArchLift(z: number): number {
  const f = Math.abs(z - 1.24);
  const r = Math.abs(z + 1.24);
  let lift = 0;
  if (f < 0.42) {
    lift = Math.max(lift, Math.sqrt(Math.max(0, 0.42 * 0.42 - f * f)) * 0.88);
  }
  if (r < 0.44) {
    lift = Math.max(lift, Math.sqrt(Math.max(0, 0.44 * 0.44 - r * r)) * 0.88);
  }
  return lift;
}

/** Builds smooth lower body shell with sculpted fenders and wheel arches */
function buildLowerBodyGeometry(): THREE.BufferGeometry {
  const stations = 58;
  const ring = 32;
  const zMin = -2.26;
  const zMax = 2.26;

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= stations; i++) {
    const u = i / stations;
    const z = zMin + (zMax - zMin) * u;
    const hw = sampleCurve(BODY_HALF_WIDTH, z);
    const beltY = sampleCurve(BELTLINE_Y, z);
    const hoodY = sampleCurve(HOOD_TOP_Y, z);
    const archLift = createWheelArchLift(z);
    const isHoodRegion = z > 0.72 || z < -1.55;
    const baseMinY = z < -1.9 ? 0.2 : z > 2.0 ? 0.165 : 0.155;

    for (let j = 0; j <= ring; j++) {
      const v = j / ring;
      const theta = v * Math.PI * 2; // 0=top center, pi/2=+x side, pi=bottom, 3pi/2=-x side
      const sinT = Math.sin(theta);
      const cosT = Math.cos(theta);

      let x = sinT * hw;
      let y = 0;

      if (cosT >= 0) {
        // Upper half: crown smoothly at hood/rear deck or stay flat-crowned under greenhouse
        const sideFactor = Math.pow(Math.abs(sinT), 0.78);
        const topEdgeY = isHoodRegion ? hoodY : beltY + 0.015;
        // Subtle Porsche fender bulge over front & rear wheels
        const fenderBump =
          (Math.exp(-Math.pow((z - 1.24) / 0.45, 2)) * 0.065 +
            Math.exp(-Math.pow((z + 1.24) / 0.55, 2)) * 0.055) *
          Math.pow(Math.abs(sinT), 1.6);
        // Side shoulder crease
        const centerY = isHoodRegion
          ? hoodY + (z > 0.72 ? -0.025 : 0.01)
          : beltY - 0.01;
        y = centerY + (beltY - centerY) * sideFactor + fenderBump;
        y = Math.max(y, baseMinY + 0.22);
        // Slight outward tumblehome below beltline
        if (Math.abs(sinT) > 0.7) {
          x *= 1 + 0.03 * (1 - cosT);
        }
        void topEdgeY;
      } else {
        // Lower half: wrap smoothly down to rocker skirt & arch clearance
        const t = -cosT; // 0 at beltline, 1 at bottom center
        const rockerWidth = hw * (1 - Math.pow(t, 2.6) * 0.16);
        x = Math.sign(sinT) * Math.abs(sinT) * rockerWidth;
        const skirtBottom = baseMinY + archLift * (Math.abs(sinT) > 0.62 ? 0.92 : 0.08);
        const midY = beltY - (beltY - skirtBottom) * Math.pow(t, 0.68);
        y = midY;
        // Subtle tucked waist crease near rocker
        if (t > 0.45 && t < 0.85 && Math.abs(z) < 0.8) {
          x *= 0.965;
        }
      }

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let i = 0; i < stations; i++) {
    for (let j = 0; j < ring; j++) {
      const a = i * (ring + 1) + j;
      const b = (i + 1) * (ring + 1) + j;
      const c = (i + 1) * (ring + 1) + (j + 1);
      const d = i * (ring + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Builds smooth fastback roof/cabin shell cap (metal roof panel + pillars contour) */
function buildGreenhouseGeometry(): THREE.BufferGeometry {
  const stations = 36;
  const across = 24;
  const zMin = -1.52;
  const zMax = 0.84;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= stations; i++) {
    const u = i / stations;
    const z = zMin + (zMax - zMin) * u;
    const hw = sampleCurve(GLASS_HALF_WIDTH, z);
    const roofY = sampleCurve(HOOD_TOP_Y, z);
    const beltY = sampleCurve(BELTLINE_Y, z);

    for (let j = 0; j <= across; j++) {
      const v = j / across;
      const s = v * 2 - 1; // -1..1
      const x = s * hw;
      const dome = Math.sqrt(Math.max(0, 1 - s * s * 0.92));
      const y = beltY - 0.02 + Math.max(0.01, roofY - beltY + 0.02) * Math.pow(dome, 0.58);
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  for (let i = 0; i < stations; i++) {
    for (let j = 0; j < across; j++) {
      const a = i * (across + 1) + j;
      const b = (i + 1) * (across + 1) + j;
      const c = (i + 1) * (across + 1) + (j + 1);
      const d = i * (across + 1) + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Builds solid painted roof arch strip over the cabin crown */
function buildRoofPanelGeometry(): THREE.BufferGeometry {
  const stations = 22;
  const across = 16;
  const zMin = -0.82;
  const zMax = 0.24;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= stations; i++) {
    const u = i / stations;
    const z = zMin + (zMax - zMin) * u;
    const hw = sampleCurve(GLASS_HALF_WIDTH, z) * 0.78;
    const roofY = sampleCurve(HOOD_TOP_Y, z) + 0.016;
    const beltY = sampleCurve(BELTLINE_Y, z);

    for (let j = 0; j <= across; j++) {
      const v = j / across;
      const s = v * 2 - 1;
      const x = s * hw;
      const drop = s * s * Math.min(0.085, (roofY - beltY) * 0.24);
      positions.push(x, roofY - drop, z);
      uvs.push(u, v);
    }
  }

  for (let i = 0; i < stations; i++) {
    for (let j = 0; j < across; j++) {
      const a = i * (across + 1) + j;
      const b = (i + 1) * (across + 1) + j;
      const c = (i + 1) * (across + 1) + (j + 1);
      const d = i * (across + 1) + (j + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function PorscheWheel({
  position,
  side,
  radius = 0.355,
  width = 0.27,
  spokes = "twin",
  wheelHex = "#c9ced6",
  caliperHex = "#d5001c",
}: {
  position: [number, number, number];
  side: "left" | "right";
  radius?: number;
  width?: number;
  spokes: "twin" | "cross" | "centerlock";
  wheelHex: string;
  caliperHex: string;
}) {
  const dir = side === "left" ? 1 : -1;
  const spokeCount = spokes === "twin" ? 5 : spokes === "cross" ? 10 : 7;

  const tireGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(radius * 0.72, -width / 2),
      new THREE.Vector2(radius * 0.93, -width / 2),
      new THREE.Vector2(radius, -width * 0.42),
      new THREE.Vector2(radius, width * 0.42),
      new THREE.Vector2(radius * 0.93, width / 2),
      new THREE.Vector2(radius * 0.72, width / 2),
      new THREE.Vector2(radius * 0.72, -width / 2),
    ];
    const g = new THREE.LatheGeometry(pts, 40);
    g.rotateZ(Math.PI / 2);
    return g;
  }, [radius, width]);

  return (
    <group position={position}>
      {/* Rotating tire & alloy assembly */}
      <group>
        <mesh geometry={tireGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#101114" roughness={0.82} metalness={0.08} />
        </mesh>

        {/* Outer metallic rim lip */}
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[radius * 0.725, 0.015, 14, 42]} />
          <meshStandardMaterial
            color={wheelHex}
            metalness={0.94}
            roughness={0.18}
          />
        </mesh>
        <mesh
          position={[dir * (width * 0.44), 0, 0]}
          rotation={[0, Math.PI / 2, 0]}
        >
          <torusGeometry args={[radius * 0.71, 0.012, 12, 42]} />
          <meshStandardMaterial
            color={wheelHex}
            metalness={0.96}
            roughness={0.14}
          />
        </mesh>

        {/* Inner dark barrel */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius * 0.69, radius * 0.69, width * 0.86, 32, 1, true]} />
          <meshStandardMaterial
            color="#15161b"
            metalness={0.7}
            roughness={0.35}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Selectable spoke designs */}
        {Array.from({ length: spokeCount }).map((_, idx) => {
          const angle = (idx / spokeCount) * Math.PI * 2;
          if (spokes === "twin") {
            return (
              <group key={idx} rotation={[angle, 0, 0]}>
                <mesh position={[dir * (width * 0.34), radius * 0.37, 0.032]}>
                  <boxGeometry args={[0.028, radius * 0.64, 0.022]} />
                  <meshStandardMaterial color={wheelHex} metalness={0.92} roughness={0.18} />
                </mesh>
                <mesh position={[dir * (width * 0.34), radius * 0.37, -0.032]}>
                  <boxGeometry args={[0.028, radius * 0.64, 0.022]} />
                  <meshStandardMaterial color={wheelHex} metalness={0.92} roughness={0.18} />
                </mesh>
              </group>
            );
          }
          if (spokes === "cross") {
            return (
              <group key={idx} rotation={[angle, 0, 0]}>
                <mesh
                  position={[dir * (width * 0.34), radius * 0.38, 0.02]}
                  rotation={[0.24, 0, 0]}
                >
                  <boxGeometry args={[0.022, radius * 0.66, 0.015]} />
                  <meshStandardMaterial color={wheelHex} metalness={0.9} roughness={0.22} />
                </mesh>
                <mesh
                  position={[dir * (width * 0.34), radius * 0.38, -0.02]}
                  rotation={[-0.24, 0, 0]}
                >
                  <boxGeometry args={[0.022, radius * 0.66, 0.015]} />
                  <meshStandardMaterial color={wheelHex} metalness={0.9} roughness={0.22} />
                </mesh>
              </group>
            );
          }
          return (
            <group key={idx} rotation={[angle, 0, 0]}>
              <mesh
                position={[dir * (width * 0.35), radius * 0.36, 0.025]}
                rotation={[0.18, 0, 0]}
              >
                <boxGeometry args={[0.02, radius * 0.65, 0.018]} />
                <meshStandardMaterial color={wheelHex} metalness={0.86} roughness={0.24} />
              </mesh>
              <mesh
                position={[dir * (width * 0.35), radius * 0.36, -0.025]}
                rotation={[-0.18, 0, 0]}
              >
                <boxGeometry args={[0.02, radius * 0.65, 0.018]} />
                <meshStandardMaterial color={wheelHex} metalness={0.86} roughness={0.24} />
              </mesh>
            </group>
          );
        })}

        {/* Center hub + crest / center-lock nut */}
        <mesh position={[dir * (width * 0.36), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.072, 0.088, 0.055, 24]} />
          <meshStandardMaterial color={wheelHex} metalness={0.94} roughness={0.18} />
        </mesh>
        <mesh position={[dir * (width * 0.4), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.036, 0.042, 0.03, 18]} />
          <meshStandardMaterial
            color={spokes === "centerlock" ? "#d5001c" : "#18191f"}
            metalness={0.85}
            roughness={0.22}
          />
        </mesh>

        {/* Cross-drilled Carbon-Ceramic Brake Rotor */}
        <mesh position={[dir * (width * 0.14), 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius * 0.56, radius * 0.56, 0.032, 32]} />
          <meshStandardMaterial color="#484b52" metalness={0.82} roughness={0.34} />
        </mesh>
      </group>

      {/* Painted 6-piston brake caliper (static mount visually inside upper-rear arc) */}
      <mesh
        position={[dir * (width * 0.16), radius * 0.12, -radius * 0.36]}
        rotation={[0.35, 0, 0]}
      >
        <boxGeometry args={[0.085, 0.16, 0.11]} />
        <meshPhysicalMaterial
          color={caliperHex}
          metalness={0.45}
          roughness={0.2}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </group>
  );
}

export function PorscheModel({
  paintHex = "#bcc2c9",
  paintMetalness = 0.88,
  paintRoughness = 0.16,
  wheelStyle = "twin",
  wheelHex = "#c9ced6",
  caliperHex = "#d5001c",
  interiorHex = "#151518",
  interiorAccentHex = "#d5001c",
  trim = "turbo-s",
  headlightsOn = true,
  interiorGlow = 0.25,
  wheelSpinRef,
  bodyGroupRef,
}: PorscheConfigProps) {
  const lowerBodyGeo = useMemo(() => buildLowerBodyGeometry(), []);
  const greenhouseGeo = useMemo(() => buildGreenhouseGeometry(), []);
  const roofGeo = useMemo(() => buildRoofPanelGeometry(), []);

  const flWheel = useRef<THREE.Group>(null);
  const frWheel = useRef<THREE.Group>(null);
  const rlWheel = useRef<THREE.Group>(null);
  const rrWheel = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!wheelSpinRef) return;
    const spin = wheelSpinRef.current;
    if (flWheel.current) flWheel.current.rotation.x = spin;
    if (frWheel.current) frWheel.current.rotation.x = spin;
    if (rlWheel.current) rlWheel.current.rotation.x = spin;
    if (rrWheel.current) rrWheel.current.rotation.x = spin;
  });

  const paintProps = {
    color: paintHex,
    metalness: paintMetalness,
    roughness: paintRoughness,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.45,
  };

  return (
    <group ref={bodyGroupRef} position={[0, 0, 0]}>
      {/* Main Sculpted 911 Body Shell */}
      <mesh geometry={lowerBodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial {...paintProps} />
      </mesh>

      {/* Solid Painted Roof Crown */}
      <mesh geometry={roofGeo} castShadow receiveShadow>
        <meshPhysicalMaterial {...paintProps} />
      </mesh>

      {/* Smoked Glass Greenhouse Canopy */}
      <mesh geometry={greenhouseGeo} castShadow>
        <meshPhysicalMaterial
          color="#0a0d12"
          metalness={0.2}
          roughness={0.04}
          transmission={0.32}
          transparent
          opacity={0.78}
          ior={1.5}
          clearcoat={1.0}
          clearcoatRoughness={0.03}
          envMapIntensity={1.6}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Subtle Dark Underbody Chassis Tub */}
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.56, 0.09, 4.18]} />
        <meshStandardMaterial color="#09090c" roughness={0.85} metalness={0.2} />
      </mesh>

      {/* Recessed Dark Wheel Arch Liners */}
      {[
        [0.72, 0.36, 1.24, 0.39],
        [-0.72, 0.36, 1.24, 0.39],
        [0.75, 0.37, -1.24, 0.41],
        [-0.75, 0.37, -1.24, 0.41],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[r, r, 0.34, 24]} />
          <meshStandardMaterial color="#050507" roughness={0.95} metalness={0.05} />
        </mesh>
      ))}

      {/* Sculpted Front Splitter & Air Intake Ducts */}
      <mesh position={[0, 0.155, 2.04]} castShadow>
        <boxGeometry args={[1.64, 0.045, 0.46]} />
        <meshStandardMaterial color="#111216" roughness={0.45} metalness={0.45} />
      </mesh>
      {[-0.48, 0, 0.48].map((x, i) => (
        <mesh key={i} position={[x, 0.28, 2.18]}>
          <boxGeometry args={[i === 1 ? 0.56 : 0.34, 0.13, 0.12]} />
          <meshStandardMaterial color="#060608" roughness={0.75} metalness={0.3} />
        </mesh>
      ))}
      {/* Horizontal intake louvers */}
      {[-0.48, 0.48].map((x, i) => (
        <group key={i} position={[x, 0.28, 2.235]}>
          <mesh position={[0, 0.025, 0]}>
            <boxGeometry args={[0.32, 0.012, 0.02]} />
            <meshStandardMaterial color="#2a2d34" metalness={0.75} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.025, 0]}>
            <boxGeometry args={[0.32, 0.012, 0.02]} />
            <meshStandardMaterial color="#2a2d34" metalness={0.75} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Iconic Porsche Round Frog-Eye Headlight Pods + 4-Point Matrix DRL */}
      {[-0.66, 0.66].map((x, idx) => (
        <group
          key={idx}
          position={[x, 0.56, 1.83]}
          rotation={[0.52, idx === 0 ? -0.14 : 0.14, 0]}
        >
          {/* Outer dark housing */}
          <mesh>
            <cylinderGeometry args={[0.145, 0.155, 0.075, 28]} />
            <meshStandardMaterial color="#0c0d11" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Glass dome */}
          <mesh position={[0, 0.032, 0]}>
            <sphereGeometry args={[0.138, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
            <meshPhysicalMaterial
              color="#d8e4f0"
              transparent
              opacity={0.32}
              roughness={0.05}
              clearcoat={1}
            />
          </mesh>
          {/* Central projector */}
          <mesh position={[0, 0.025, 0]}>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial
              color="#f8fbff"
              emissive={headlightsOn ? "#e8f2ff" : "#111111"}
              emissiveIntensity={headlightsOn ? 2.4 : 0}
            />
          </mesh>
          {/* Iconic 4-point LED DRL dots */}
          {[
            [-0.062, 0.062],
            [0.062, 0.062],
            [-0.062, -0.062],
            [0.062, -0.062],
          ].map(([dx, dz], p) => (
            <mesh key={p} position={[dx, 0.028, dz]}>
              <boxGeometry args={[0.03, 0.015, 0.022]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={headlightsOn ? "#f5f9ff" : "#111111"}
                emissiveIntensity={headlightsOn ? 3.2 : 0}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Front hood subtle badge emblem */}
      <mesh position={[0, 0.435, 2.04]} rotation={[1.28, 0, 0]}>
        <cylinderGeometry args={[0.026, 0.022, 0.012, 6]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Side Rocker Skirts */}
      {[-0.87, 0.87].map((x, i) => (
        <mesh key={i} position={[x, 0.165, 0]}>
          <boxGeometry args={[0.08, 0.055, 1.84]} />
          <meshStandardMaterial color="#101116" roughness={0.42} metalness={0.5} />
        </mesh>
      ))}

      {/* Side Air Intake Blades (prominent on Turbo S / GT3) */}
      {trim !== "carrera" &&
        [-0.94, 0.94].map((x, i) => (
          <mesh key={i} position={[x, 0.49, -0.78]} rotation={[0, 0, i === 0 ? -0.08 : 0.08]}>
            <boxGeometry args={[0.065, 0.28, 0.34]} />
            <meshStandardMaterial color="#090a0d" roughness={0.6} metalness={0.35} />
          </mesh>
        ))}

      {/* Sculpted Teardrop Side Mirrors */}
      {[-0.89, 0.89].map((x, i) => {
        const dir = x > 0 ? 1 : -1;
        return (
          <group key={i} position={[x, 0.82, 0.46]}>
            <mesh position={[dir * 0.05, -0.02, 0]} rotation={[0, 0, dir * -0.4]}>
              <boxGeometry args={[0.11, 0.028, 0.06]} />
              <meshStandardMaterial color="#14151a" metalness={0.7} roughness={0.3} />
            </mesh>
            <mesh position={[dir * 0.115, 0.015, -0.02]} scale={[1.35, 0.78, 0.95]}>
              <sphereGeometry args={[0.072, 18, 14]} />
              <meshPhysicalMaterial {...paintProps} />
            </mesh>
          </group>
        );
      })}

      {/* Flush Door Handles */}
      {[-0.9, 0.9].map((x, i) => (
        <mesh key={i} position={[x, 0.69, -0.18]}>
          <boxGeometry args={[0.02, 0.022, 0.16]} />
          <meshStandardMaterial color="#d4d7dd" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}

      {/* Iconic Full-Width Rear LED Light Bar */}
      <group position={[0, 0.625, -2.18]}>
        <mesh>
          <boxGeometry args={[1.56, 0.072, 0.095]} />
          <meshStandardMaterial color="#110406" metalness={0.5} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.002, -0.042]}>
          <boxGeometry args={[1.52, 0.024, 0.03]} />
          <meshStandardMaterial
            color="#ff1a34"
            emissive="#e10620"
            emissiveIntensity={3.6}
            toneMapped={false}
          />
        </mesh>
        {/* Outer tail lamp blades */}
        {[-0.64, 0.64].map((x, idx) => (
          <mesh key={idx} position={[x, 0.008, -0.046]}>
            <boxGeometry args={[0.24, 0.044, 0.025]} />
            <meshStandardMaterial
              color="#ff2a42"
              emissive="#d5001c"
              emissiveIntensity={2.8}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>

      {/* Rear Engine Deck Intake Slats */}
      {Array.from({ length: 9 }).map((_, idx) => (
        <mesh
          key={idx}
          position={[(idx - 4) * 0.095, 0.86, -1.68]}
          rotation={[-0.25, 0, 0]}
        >
          <boxGeometry args={[0.018, 0.02, 0.34]} />
          <meshStandardMaterial color="#18191e" metalness={0.7} roughness={0.35} />
        </mesh>
      ))}

      {/* Rear Diffuser + Dual Center Titanium Exhaust Tips */}
      <mesh position={[0, 0.25, -2.14]}>
        <boxGeometry args={[1.48, 0.16, 0.22]} />
        <meshStandardMaterial color="#0d0e12" roughness={0.55} metalness={0.45} />
      </mesh>
      {[-0.46, -0.18, 0.18, 0.46].map((x, i) => (
        <mesh key={i} position={[x, 0.21, -2.23]}>
          <boxGeometry args={[0.024, 0.1, 0.09]} />
          <meshStandardMaterial color="#23262d" roughness={0.4} metalness={0.7} />
        </mesh>
      ))}
      {[-0.085, 0.085].map((x, i) => (
        <mesh key={i} position={[x, 0.23, -2.24]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.052, 0.11, 20]} />
          <meshStandardMaterial color="#9ea5b0" metalness={0.95} roughness={0.2} />
        </mesh>
      ))}

      {/* Trim-Specific Rear Aero Wing */}
      {trim === "turbo-s" && (
        <group position={[0, 0.86, -1.96]}>
          {[-0.42, 0.42].map((x, i) => (
            <mesh key={i} position={[x, 0.055, 0.02]} rotation={[-0.25, 0, 0]}>
              <boxGeometry args={[0.045, 0.12, 0.18]} />
              <meshStandardMaterial color="#15161b" metalness={0.7} roughness={0.28} />
            </mesh>
          ))}
          <mesh position={[0, 0.115, -0.02]} rotation={[0.09, 0, 0]} castShadow>
            <boxGeometry args={[1.56, 0.032, 0.24]} />
            <meshPhysicalMaterial {...paintProps} />
          </mesh>
        </group>
      )}
      {trim === "gt3" && (
        <group position={[0, 0.91, -2.02]}>
          {[-0.36, 0.36].map((x, i) => (
            <mesh key={i} position={[x, 0.16, 0.08]} rotation={[-0.38, 0, 0]}>
              <boxGeometry args={[0.036, 0.34, 0.14]} />
              <meshStandardMaterial color="#131418" metalness={0.75} roughness={0.28} />
            </mesh>
          ))}
          <mesh position={[0, 0.295, -0.04]} rotation={[0.11, 0, 0]} castShadow>
            <boxGeometry args={[1.76, 0.036, 0.3]} />
            <meshPhysicalMaterial color="#17181c" metalness={0.55} roughness={0.22} clearcoat={0.9} />
          </mesh>
          {[-0.88, 0.88].map((x, i) => (
            <mesh key={i} position={[x, 0.285, -0.04]}>
              <boxGeometry args={[0.026, 0.16, 0.34]} />
              <meshStandardMaterial color="#d5001c" metalness={0.5} roughness={0.28} />
            </mesh>
          ))}
        </group>
      )}

      {/* Detailed Interior Cockpit (Showcased in Scroll Section 3: The Interior) */}
      <group position={[0, 0, -0.05]}>
        {/* Cabin Floor Tub */}
        <mesh position={[0, 0.24, 0]}>
          <boxGeometry args={[1.38, 0.06, 1.85]} />
          <meshStandardMaterial color="#0b0b0e" roughness={0.9} />
        </mesh>

        {/* Twin Sport Bucket Seats */}
        {[-0.36, 0.36].map((x, i) => (
          <group key={i} position={[x, 0.42, -0.18]}>
            {/* Cushion */}
            <mesh position={[0, 0, 0.12]}>
              <boxGeometry args={[0.42, 0.12, 0.48]} />
              <meshStandardMaterial color={interiorHex} roughness={0.62} />
            </mesh>
            {/* Seat Side Bolsters */}
            {[-0.21, 0.21].map((bx, b) => (
              <mesh key={b} position={[bx, 0.08, 0.1]}>
                <boxGeometry args={[0.07, 0.14, 0.44]} />
                <meshStandardMaterial color={interiorHex} roughness={0.58} />
              </mesh>
            ))}
            {/* Sculpted Backrest */}
            <mesh position={[0, 0.3, -0.16]} rotation={[-0.26, 0, 0]}>
              <boxGeometry args={[0.42, 0.56, 0.1]} />
              <meshStandardMaterial color={interiorHex} roughness={0.6} />
            </mesh>
            {/* Integrated Headrest + Accent Stripe */}
            <mesh position={[0, 0.61, -0.24]} rotation={[-0.2, 0, 0]}>
              <boxGeometry args={[0.24, 0.16, 0.09]} />
              <meshStandardMaterial color={interiorHex} roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.36, -0.105]} rotation={[-0.26, 0, 0]}>
              <boxGeometry args={[0.055, 0.42, 0.015]} />
              <meshStandardMaterial
                color={interiorAccentHex}
                roughness={0.4}
                emissive={interiorAccentHex}
                emissiveIntensity={0.18}
              />
            </mesh>
          </group>
        ))}

        {/* Sloped Center Console & Glowing PCM Infotainment Screen */}
        <mesh position={[0, 0.44, 0.28]}>
          <boxGeometry args={[0.26, 0.24, 1.02]} />
          <meshStandardMaterial color={interiorHex} roughness={0.45} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.69, 0.55]} rotation={[-0.25, 0, 0]}>
          <boxGeometry args={[0.28, 0.14, 0.025]} />
          <meshStandardMaterial
            color="#101826"
            emissive="#4da6ff"
            emissiveIntensity={0.5 + interiorGlow * 0.7}
            roughness={0.12}
          />
        </mesh>
        {/* PDK Gear Toggle */}
        <mesh position={[0, 0.59, 0.18]}>
          <boxGeometry args={[0.045, 0.075, 0.032]} />
          <meshStandardMaterial color="#d4d7dd" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Dashboard Cowl */}
        <mesh position={[0, 0.7, 0.62]}>
          <boxGeometry args={[1.38, 0.18, 0.36]} />
          <meshStandardMaterial color={interiorHex} roughness={0.58} />
        </mesh>
        {/* Ambient Red Cabin Light Strip */}
        <mesh position={[0, 0.73, 0.445]}>
          <boxGeometry args={[1.34, 0.01, 0.015]} />
          <meshStandardMaterial
            color="#ff1a34"
            emissive="#d5001c"
            emissiveIntensity={0.8 + interiorGlow * 2.2}
          />
        </mesh>

        {/* Iconic 5-Dial Instrument Cluster (RHD/LHD neutral left-side showcase) */}
        <group position={[-0.36, 0.77, 0.46]} rotation={[-0.2, 0, 0]}>
          {[-0.14, -0.07, 0, 0.07, 0.14].map((dx, d) => (
            <mesh key={d} position={[dx, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[d === 2 ? 0.042 : 0.03, d === 2 ? 0.042 : 0.03, 0.018, 20]} />
              <meshStandardMaterial
                color={d === 2 ? "#d5001c" : "#111318"}
                emissive={d === 2 ? "#d5001c" : "#89b4ff"}
                emissiveIntensity={d === 2 ? 1.8 + interiorGlow : 0.55 + interiorGlow * 0.6}
              />
            </mesh>
          ))}
        </group>

        {/* Sport Steering Wheel with Racing Red 12-o'clock Marker */}
        <group position={[-0.36, 0.71, 0.25]} rotation={[-0.38, 0, 0]}>
          <mesh>
            <torusGeometry args={[0.165, 0.02, 14, 32]} />
            <meshStandardMaterial color="#121317" roughness={0.48} />
          </mesh>
          {/* Red 12-o'clock stripe */}
          <mesh position={[0, 0.165, 0]}>
            <boxGeometry args={[0.022, 0.042, 0.044]} />
            <meshStandardMaterial color="#d5001c" emissive="#d5001c" emissiveIntensity={0.6} />
          </mesh>
          {/* Steering hub & spokes */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.036, 20]} />
            <meshStandardMaterial color="#17181d" roughness={0.4} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.31, 0.028, 0.018]} />
            <meshStandardMaterial color="#b4b9c4" metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.078, 0]}>
            <boxGeometry args={[0.032, 0.14, 0.018]} />
            <meshStandardMaterial color="#b4b9c4" metalness={0.85} roughness={0.22} />
          </mesh>
        </group>

        {/* Soft interior illumination point light */}
        <pointLight
          position={[0, 1.0, 0.08]}
          intensity={interiorGlow * 1.9}
          distance={2.6}
          color="#ffe6d8"
        />
      </group>

      {/* Four Forged Wheels with Brake Rotors & Calipers */}
      <group ref={flWheel}>
        <PorscheWheel
          position={[0.835, 0.355, 1.24]}
          side="left"
          radius={0.355}
          width={0.255}
          spokes={wheelStyle}
          wheelHex={wheelHex}
          caliperHex={caliperHex}
        />
      </group>
      <group ref={frWheel}>
        <PorscheWheel
          position={[-0.835, 0.355, 1.24]}
          side="right"
          radius={0.355}
          width={0.255}
          spokes={wheelStyle}
          wheelHex={wheelHex}
          caliperHex={caliperHex}
        />
      </group>
      <group ref={rlWheel}>
        <PorscheWheel
          position={[0.865, 0.372, -1.24]}
          side="left"
          radius={0.372}
          width={0.3}
          spokes={wheelStyle}
          wheelHex={wheelHex}
          caliperHex={caliperHex}
        />
      </group>
      <group ref={rrWheel}>
        <PorscheWheel
          position={[-0.865, 0.372, -1.24]}
          side="right"
          radius={0.372}
          width={0.3}
          spokes={wheelStyle}
          wheelHex={wheelHex}
          caliperHex={caliperHex}
        />
      </group>
    </group>
  );
}
