"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Line, Text } from "@react-three/drei";
import * as THREE from "three";
import { VENTURES } from "@/lib/data";

const CORE_COLOR = "#28d17e";
const ORBIT_COLOR = "rgba(238,242,255,0.14)";

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y += 0.004;
    const s = 1 + Math.sin(state.clock.elapsedTime * 1.2) * 0.06;
    ref.current.scale.setScalar(s);
  });
  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={CORE_COLOR} emissive={CORE_COLOR} emissiveIntensity={1.2} metalness={0.5} roughness={0.3} />
      </mesh>
      <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh>
          <sphereGeometry args={[1.4, 32, 32]} />
          <meshBasicMaterial color={CORE_COLOR} transparent opacity={0.05} wireframe />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitNode({
  venture,
  index,
  count,
  hovered,
  onHover,
}: {
  venture: (typeof VENTURES)[number];
  index: number;
  count: number;
  hovered: boolean;
  onHover: (id: string | null) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const radius = 3.6 + (index % 3) * 1.2;
  const speed = 0.16 + (index % 5) * 0.035;
  const phase = (index / Math.max(1, count)) * Math.PI * 2;
  const color = venture.color || "#28d17e";

  useFrame((state) => {
    if (!group.current) return;
    const a = state.clock.elapsedTime * speed + phase;
    group.current.position.x = Math.cos(a) * radius;
    group.current.position.z = Math.sin(a) * radius * 0.6;
    group.current.position.y = Math.sin(a * 1.3) * 0.7;
    group.current.rotation.y = state.clock.elapsedTime * 0.3;
  });

  return (
    <group ref={group}>
      <mesh
        onPointerOver={(e) => { e.stopPropagation(); onHover(venture.id); }}
        onPointerOut={() => onHover(null)}
      >
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={hovered ? 2 : 1} />
      </mesh>
      {hovered && (
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.4}>
          <Text
            position={[0, 0.55, 0]}
            fontSize={0.32}
            color="#f5f7fa"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.04}
            outlineColor="#05070d"
          >
            {venture.name}
          </Text>
        </Float>
      )}
    </group>
  );
}

function Scene({ hovered, onHover }: { hovered: string | null; onHover: (id: string | null) => void }) {
  const count = VENTURES.length;
  const orbPoints = VENTURES.map((_, i) => {
    const radius = 3.6 + (i % 3) * 1.2;
    const phase = (i / Math.max(1, count)) * Math.PI * 2;
    const pts: [number, number, number][] = [];
    for (let k = 0; k <= 64; k++) {
      const a = (k / 64) * Math.PI * 2;
      pts.push([Math.cos(a + phase) * radius, Math.sin(a * 1.3 + phase) * 0.7, Math.sin(a + phase) * radius * 0.6]);
    }
    return pts;
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[6, 8, 6]} intensity={40} color="#ffffff" />
      <pointLight position={[-6, -4, -6]} intensity={22} color={CORE_COLOR} />
      <Core />
      <Sparkles count={130} scale={[12, 8, 12]} size={1.2} speed={0.25} opacity={0.4} color="#7ec8ff" />
      {VENTURES.map((v, i) => (
        <OrbitNode key={v.id} venture={v} index={i} count={count} hovered={hovered === v.id} onHover={onHover} />
      ))}
      {orbPoints.map((pts, i) => (
        <Line key={`ln-${i}`} points={pts} color={ORBIT_COLOR} lineWidth={0.5} transparent opacity={0.7} />
      ))}
    </>
  );
}

export default function HeroScene({ hovered, onHover }: {
  hovered: string | null;
  onHover: (id: string | null) => void;
}) {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 42 }} dpr={[1, 2]}>
      <Scene hovered={hovered} onHover={onHover} />
    </Canvas>
  );
}
