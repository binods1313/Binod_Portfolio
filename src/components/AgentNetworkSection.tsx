"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, Text } from "@react-three/drei";
import * as THREE from "three";
import { AGENTS } from "@/lib/data";
import { InView } from "@/components/InView";

function NodeMesh({
  agent,
  index,
  total,
  hovered,
  onHover,
}: {
  agent: (typeof AGENTS)[number];
  index: number;
  total: number;
  hovered: boolean;
  onHover: (id: string | null) => void;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const angle = (index / Math.max(1, total)) * Math.PI * 2;
  const radius = 2.1 + (index % 2) * 0.8;
  const pulse = useRef(0);

  useFrame((state) => {
    if (!ref.current) return;
    pulse.current += 0.02;
    const s = 1 + Math.sin(pulse.current * 2) * 0.1;
    ref.current.scale.setScalar(s);
    const y = Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.4;
    ref.current.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius * 0.5);
  });

  return (
    <group>
      <mesh
        ref={ref}
        onPointerOver={(e) => { e.stopPropagation(); onHover(agent.id); }}
        onPointerOut={() => onHover(null)}
      >
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial color={agent.color} emissive={agent.color} emissiveIntensity={hovered ? 2 : 1.2} metalness={0.4} roughness={0.3} />
      </mesh>
      {hovered && (
        <Float speed={1.2} floatIntensity={0.4}>
          <Text position={[0, 0.55, 0]} fontSize={0.3} color="#f5f7fa" anchorX="center" anchorY="middle" outlineWidth={0.04} outlineColor="#05070d">
            {agent.name}
          </Text>
          <Text position={[0, 0.15, 0]} fontSize={0.16} color="#9aa0b5" anchorX="center" anchorY="middle">
            {agent.role}
          </Text>
        </Float>
      )}
    </group>
  );
}

function NetworkScene({ hovered, onHover }: { hovered: string | null; onHover: (id: string | null) => void }) {
  const total = AGENTS.length;
  const center = new THREE.Vector3(0, 0, 0);
  const pointLines = AGENTS.map((_, i) => {
    const angle = (i / Math.max(1, total)) * Math.PI * 2;
    const radius = 2.1 + (i % 2) * 0.8;
    return [
      center,
      new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius * 0.5),
    ] as [THREE.Vector3, THREE.Vector3];
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 6, 4]} intensity={35} />
      <mesh>
        <sphereGeometry args={[0.55, 32, 32]} />
        <meshStandardMaterial color="#28d17e" emissive="#28d17e" emissiveIntensity={1.6} metalness={0.5} roughness={0.2} />
      </mesh>
      {AGENTS.map((a, i) => (
        <NodeMesh key={a.id} agent={a} index={i} total={total} hovered={hovered === a.id} onHover={onHover} />
      ))}
      {pointLines.map((pts, i) => (
        <Line key={`conn-${i}`} points={pts} color={AGENTS[i].color} lineWidth={0.8} transparent opacity={0.45} />
      ))}
    </>
  );
}

export default function AgentNetworkSection() {
  const [hovered, setHovered] = useState<string | null>(null);
  const hoveredAgent = AGENTS.find((a) => a.id === hovered);

  return (
    <section id="agent-network" className="relative section-pad">
      <div className="container-1400">
        <div className="section-head">
          <div className="eyebrow">Live · Signature</div>
          <h2 className="display-2 mt-4">
            Agent <span className="text-gradient">Network Status</span>
          </h2>
          <p className="body mt-4">
            Eight autonomous agents, one core. Hover a node to inspect its mission — full roster in the panel.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-stretch">
          {/* Canvas — framed, with hover detail pane overlay */}
          <div className="glass rounded-3xl overflow-hidden relative h-[420px] lg:h-[480px]">
            <InView className="absolute inset-0">
              <Canvas camera={{ position: [0, 0, 6.5], fov: 45 }} dpr={[1, 2]}>
                <NetworkScene hovered={hovered} onHover={setHovered} />
              </Canvas>
            </InView>
            <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
              {hoveredAgent ? (
                <div className="glass-strong rounded-2xl px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full heartbeat" style={{ background: hoveredAgent.color }} />
                    <span className="font-semibold">{hoveredAgent.name}</span>
                  </div>
                  <div className="caption mt-1">{hoveredAgent.role}</div>
                  <p className="body mt-2 text-[14px]">{hoveredAgent.mission}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {hoveredAgent.capabilities.slice(0, 3).map((c) => (
                      <span key={c} className="caption px-2.5 py-0.5 rounded-full bg-[color:var(--card)]">{c}</span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="glass-strong rounded-2xl px-5 py-4 text-center">
                  <span className="caption">Hover a node to inspect</span>
                </div>
              )}
            </div>
          </div>

          {/* Side panel — names + role, always visible, no floating labels */}
          <div className="glass rounded-3xl p-6 flex flex-col gap-2">
            <div className="eyebrow mb-2">Roster</div>
            {AGENTS.map((a) => (
              <button
                key={a.id}
                onMouseEnter={() => setHovered(a.id)}
                onMouseLeave={() => setHovered(null)}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition border ${
                  hovered === a.id
                    ? "border-[color:var(--primary)] bg-[color:var(--card)]"
                    : "border-transparent hover:bg-[color:var(--card)]/60"
                }`}
              >
                <span className="w-2 h-2 rounded-full heartbeat shrink-0" style={{ background: a.color }} />
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold truncate">{a.name}</span>
                  <span className="block caption truncate">{a.role}</span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[color:var(--primary)]">{a.status}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
