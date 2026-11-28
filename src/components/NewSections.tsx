"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Text, Line } from "@react-three/drei";
import * as THREE from "three";
import { AGENTS, VENTURES } from "@/lib/data";
import { InView } from "@/components/InView";

/* ------------------------------------------------------------------ */
/* FOSP-11 — Agent Showcase grid                                       */
/* ------------------------------------------------------------------ */
export function AgentShowcase() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="agents" className="relative section-pad">
      <div className="container-1400">
        <div className="section-head">
          <div className="eyebrow">Crew</div>
          <h2 className="display-2 mt-4">
            The <span className="text-gradient">Agents</span>
          </h2>
          <p className="body mt-4">Eight specialized agents, one coordination layer.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
          {AGENTS.map((a, i) => (
            <motion.button
              key={a.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.06 }}
              whileHover={{ y: -6 }}
              onClick={() => setSelected(selected === a.id ? null : a.id)}
              className="glass rounded-3xl p-6 text-left cursor-pointer flex flex-col h-full"
              style={{ borderTop: `3px solid ${a.color}` }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black text-[color:var(--bg)]"
                  style={{ background: `linear-gradient(135deg, ${a.color}, var(--accent))` }}
                >
                  {a.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{a.name}</div>
                  <div className="caption truncate">{a.role}</div>
                </div>
              </div>

              <p className="body mt-4 flex-1">{a.mission}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {a.capabilities.slice(0, 3).map((c) => (
                  <span key={c} className="caption px-2.5 py-0.5 rounded-full bg-[color:var(--card)]">
                    {c}
                  </span>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[color:var(--border)] flex items-center justify-between">
                <span className="caption flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full heartbeat" style={{ background: a.color }} />
                  {a.status}
                </span>
                <span className="caption text-[color:var(--primary)]">{a.projects.join(" · ")}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FOSP-08 — AI Ecosystem Map (Three.js orbital system)               */
/* ------------------------------------------------------------------ */
function PlanetNode({ venture, index, count, active, onSelect }: {
  venture: (typeof VENTURES)[number];
  index: number;
  count: number;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const angle = (index / Math.max(1, count)) * Math.PI * 2;
  const radius = 2.6 + (index % 3) * 0.9;
  const speed = 0.12 + (index % 4) * 0.03;
  const color = venture.color || "#28d17e";

  useFrame((state) => {
    if (!ref.current) return;
    const a = state.clock.elapsedTime * speed + angle;
    ref.current.position.x = Math.cos(a) * radius;
    ref.current.position.z = Math.sin(a) * radius;
    ref.current.position.y = Math.sin(a * 1.2) * 0.5;
    const s = (active ? 1.3 : 1) + Math.sin(state.clock.elapsedTime * 2 + index) * 0.06;
    ref.current.scale.setScalar(s);
  });

  return (
    <mesh ref={ref} onClick={(e) => { e.stopPropagation(); onSelect(venture.id); }}>
      <sphereGeometry args={[active ? 0.42 : 0.34, 24, 24]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 2 : 1} />
    </mesh>
  );
}

function EcosystemScene({ active, onSelect }: { active: string | null; onSelect: (id: string) => void }) {
  const count = VENTURES.length;
  const orbits = VENTURES.map((_, i) => {
    const radius = 2.6 + (i % 3) * 0.9;
    const pts: [number, number, number][] = [];
    for (let k = 0; k <= 72; k++) {
      const a = (k / 72) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
    }
    return pts;
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 6, 4]} intensity={35} />
      <mesh>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial color="#28d17e" emissive="#28d17e" emissiveIntensity={1.6} metalness={0.5} roughness={0.2} />
      </mesh>
      <Float speed={1.2} floatIntensity={0.4}>
        <Text position={[0, 1.1, 0]} fontSize={0.3} color="#f5f7fa" anchorX="center" anchorY="middle">Hermes</Text>
      </Float>
      {VENTURES.map((v, i) => (
        <PlanetNode key={v.id} venture={v} index={i} count={count} active={active === v.id} onSelect={onSelect} />
      ))}
      {orbits.map((pts, i) => (
        <Line key={`orbit-${i}`} points={pts} color="rgba(238,242,255,0.12)" lineWidth={0.5} transparent opacity={0.6} />
      ))}
      <Sparkles count={120} scale={[10, 6, 10]} size={1.1} speed={0.25} opacity={0.4} />
    </>
  );
}

export function EcosystemMap() {
  const [active, setActive] = useState<string | null>(null);
  const activeVenture = VENTURES.find((v) => v.id === active);

  return (
    <section id="ecosystem" className="relative section-pad">
      <div className="container-1400">
        <div className="section-head">
          <div className="eyebrow">The System</div>
          <h2 className="display-2 mt-4">
            AI <span className="text-gradient">Ecosystem Map</span>
          </h2>
          <p className="body mt-4">Every venture orbits the core. Click a node to inspect it.</p>
        </div>

        <div className="glass rounded-3xl overflow-hidden relative h-[440px] md:h-[520px]">
          <InView className="absolute inset-0">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 2]}>
              <EcosystemScene active={active} onSelect={setActive} />
            </Canvas>
          </InView>
          <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
            {activeVenture ? (
              <div className="glass-strong rounded-2xl px-5 py-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{activeVenture.name}</span>
                  <span className="caption uppercase tracking-widest text-[color:var(--primary)]">{activeVenture.status}</span>
                </div>
                <p className="body mt-1 text-[14px]">{activeVenture.description}</p>
                <div className="mt-2 caption text-[color:var(--accent)]">
                  Agent: {activeVenture.agent} · {activeVenture.techStack.join(" · ")}
                </div>
              </div>
            ) : (
              <div className="glass-strong rounded-2xl px-5 py-4 text-center">
                <span className="caption">Click a planet to inspect</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FOSP-12 — 3D Motion Showcase (shader/particles/morph)              */
/* ------------------------------------------------------------------ */
function MorphBlob() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const s = 1 + Math.sin(t * 1.2) * 0.15;
    ref.current.scale.setScalar(s);
    ref.current.rotation.x = t * 0.2;
    ref.current.rotation.y = t * 0.3;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.2, 3]} />
      <meshStandardMaterial color="#28d17e" emissive="#28d17e" emissiveIntensity={0.6} wireframe metalness={0.6} roughness={0.3} />
    </mesh>
  );
}

function OrbRing() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.z = state.clock.elapsedTime * 0.3;
  });
  return (
    <group ref={group} rotation={[Math.PI / 2.6, 0, 0]}>
      <mesh>
        <torusGeometry args={[1.8, 0.015, 8, 96]} />
        <meshBasicMaterial color="#5eb1ff" transparent opacity={0.7} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.2, 0.012, 8, 96]} />
        <meshBasicMaterial color="#28d17e" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function MotionScene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 6, 4]} intensity={35} />
      <MorphBlob />
      <OrbRing />
      <Sparkles count={260} scale={[9, 9, 9]} size={2.2} speed={0.5} opacity={0.55} color="#8fe3bd" />
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.5}>
        <mesh position={[2.8, 1, 0]}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color="#ff8a3d" emissive="#ff8a3d" emissiveIntensity={1} />
        </mesh>
        <mesh position={[-2.6, -1.1, 0.4]}>
          <dodecahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial color="#5eb1ff" emissive="#5eb1ff" emissiveIntensity={1} />
        </mesh>
      </Float>
    </>
  );
}

export function MotionShowcase() {
  return (
    <section id="motion" className="relative section-pad">
      <div className="container-1400">
        <div className="section-head">
          <div className="eyebrow">Engineering</div>
          <h2 className="display-2 mt-4">
            3D <span className="text-gradient">Motion Showcase</span>
          </h2>
          <p className="body mt-4">Shaders, particles, morphing geometry, interactive lighting.</p>
        </div>

        <div className="glass rounded-3xl overflow-hidden h-[420px] md:h-[480px]">
          <InView className="absolute inset-0">
            <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]}>
              <MotionScene />
            </Canvas>
          </InView>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {["Morphing Geometry", "Particles", "Interactive Lighting", "Orbital Rings"].map((t) => (
            <div key={t} className="glass rounded-2xl px-5 py-4 text-center">
              <span className="caption uppercase tracking-widest">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
