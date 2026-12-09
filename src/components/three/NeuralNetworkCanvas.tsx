"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";

type DepthLayer = "background" | "midground" | "foreground";

interface NetworkNode {
  position: [number, number, number];
  color: string;
  size: number;
  layer: DepthLayer;
  phase: number;
}

interface NetworkConnection {
  from: NetworkNode;
  to: NetworkNode;
  opacity: number;
  color: string;
  phase: number;
}

const palette = {
  cyan: "#00D4FF",
  sky: "#38BDF8",
  indigo: "#6366F1",
  violet: "#8B5CF6",
};

const layerSettings: Record<
  DepthLayer,
  { count: number; z: [number, number]; size: [number, number]; opacity: number }
> = {
  background: {
    count: 38,
    z: [-13, -7],
    size: [0.025, 0.055],
    opacity: 0.28,
  },
  midground: {
    count: 30,
    z: [-6, 1],
    size: [0.04, 0.075],
    opacity: 0.55,
  },
  foreground: {
    count: 18,
    z: [1, 5],
    size: [0.055, 0.095],
    opacity: 0.9,
  },
};

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function createNodes(): NetworkNode[] {
  const colors = [palette.cyan, palette.sky, palette.indigo, palette.violet];
  const layers: DepthLayer[] = ["background", "midground", "foreground"];
  const nodes: NetworkNode[] = [];
  let seed = 17;

  layers.forEach((layer) => {
    const settings = layerSettings[layer];
    for (let i = 0; i < settings.count; i += 1) {
      seed += 1;
      const x = (seededRandom(seed) - 0.5) * (layer === "foreground" ? 15 : 22);
      seed += 1;
      const y = (seededRandom(seed) - 0.5) * (layer === "foreground" ? 9 : 13);
      seed += 1;
      const z =
        settings.z[0] + seededRandom(seed) * (settings.z[1] - settings.z[0]);
      seed += 1;
      const size =
        settings.size[0] + seededRandom(seed) * (settings.size[1] - settings.size[0]);

      nodes.push({
        position: [x, y, z],
        color: colors[Math.floor(seededRandom(seed + 31) * colors.length)],
        size,
        layer,
        phase: seededRandom(seed + 71) * Math.PI * 2,
      });
    }
  });

  return nodes;
}

function createConnections(nodes: NetworkNode[]): NetworkConnection[] {
  const connections: NetworkConnection[] = [];
  const seen = new Set<string>();
  const maxByLayer: Record<DepthLayer, number> = {
    background: 2.9,
    midground: 3.4,
    foreground: 3.8,
  };

  nodes.forEach((node, nodeIndex) => {
    const candidates = nodes
      .map((candidate, candidateIndex) => {
        const distance = new THREE.Vector3(...node.position).distanceTo(
          new THREE.Vector3(...candidate.position),
        );
        return { candidate, candidateIndex, distance };
      })
      .filter(({ candidate, candidateIndex, distance }) => {
        if (candidateIndex === nodeIndex) return false;
        if (candidate.layer !== node.layer) return false;
        return distance < maxByLayer[node.layer];
      })
      .sort((a, b) => a.distance - b.distance)
      .slice(0, node.layer === "foreground" ? 3 : 2);

    candidates.forEach(({ candidate, candidateIndex, distance }) => {
      const key = [nodeIndex, candidateIndex].sort((a, b) => a - b).join("-");
      if (seen.has(key)) return;
      seen.add(key);

      const proximity = 1 - distance / maxByLayer[node.layer];
      connections.push({
        from: node,
        to: candidate,
        opacity: 0.05 + proximity * layerSettings[node.layer].opacity * 0.42,
        color: node.color,
        phase: node.phase + candidate.phase,
      });
    });
  });

  return connections;
}

function NetworkNodeMesh({ node }: { node: NetworkNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const baseY = node.position[1];
  const layerOpacity = layerSettings[node.layer].opacity;

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const time = clock.getElapsedTime();
    groupRef.current.position.y =
      baseY + Math.sin(time * 0.16 + node.phase) * (node.layer === "foreground" ? 0.12 : 0.2);
    groupRef.current.position.x =
      node.position[0] + Math.cos(time * 0.11 + node.phase) * 0.06;
  });

  return (
    <group ref={groupRef} position={node.position}>
      <mesh>
        <sphereGeometry args={[node.size, 14, 14]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={node.layer === "foreground" ? 2.2 : 1.3}
          roughness={0.25}
          metalness={0.15}
          transparent
          opacity={layerOpacity}
        />
      </mesh>
      <mesh scale={node.layer === "foreground" ? 3.4 : 2.6}>
        <sphereGeometry args={[node.size, 12, 12]} />
        <meshBasicMaterial
          color={node.color}
          transparent
          opacity={node.layer === "foreground" ? 0.075 : 0.04}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function NetworkConnectionLine({ connection }: { connection: NetworkConnection }) {
  const lineRef = useRef<React.ComponentRef<typeof Line>>(null);
  const points = useMemo(
    () => [connection.from.position, connection.to.position],
    [connection],
  );

  useFrame(({ clock }) => {
    const material = lineRef.current?.material;
    if (!material || !("opacity" in material)) return;
    const pulse = 0.78 + Math.sin(clock.getElapsedTime() * 0.32 + connection.phase) * 0.22;
    material.opacity = connection.opacity * pulse;
  });

  return (
    <Line
      ref={lineRef}
      points={points}
      color={connection.color}
      lineWidth={0.55}
      transparent
      opacity={connection.opacity}
      depthWrite={false}
    />
  );
}

function NetworkLayer({ layer }: { layer: DepthLayer }) {
  const groupRef = useRef<THREE.Group>(null);
  const nodes = useMemo(() => createNodes(), []);
  const connections = useMemo(() => createConnections(nodes), [nodes]);
  const layerNodes = useMemo(
    () => nodes.filter((node) => node.layer === layer),
    [layer, nodes],
  );
  const layerConnections = useMemo(
    () => connections.filter((connection) => connection.from.layer === layer),
    [connections, layer],
  );

  useFrame(({ clock, pointer }) => {
    if (!groupRef.current) return;
    const time = clock.getElapsedTime();
    const speed = layer === "foreground" ? 0.004 : layer === "midground" ? 0.007 : 0.01;
    const depth = layer === "foreground" ? 0.08 : layer === "midground" ? 0.05 : 0.03;

    groupRef.current.rotation.y = time * speed + pointer.x * depth;
    groupRef.current.rotation.x = Math.sin(time * 0.035) * 0.01 - pointer.y * depth * 0.45;
    groupRef.current.position.y = Math.sin(time * 0.06 + layer.length) * 0.08;
  });

  return (
    <group ref={groupRef}>
      {layerConnections.map((connection, index) => (
        <NetworkConnectionLine
          key={`${layer}-connection-${index}`}
          connection={connection}
        />
      ))}
      {layerNodes.map((node, index) => (
        <NetworkNodeMesh key={`${layer}-node-${index}`} node={node} />
      ))}
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock, pointer }) => {
    const time = clock.getElapsedTime();
    target.set(
      Math.sin(time * 0.045) * 0.22 + pointer.x * 0.12,
      Math.cos(time * 0.038) * 0.12 + pointer.y * 0.08,
      8.5 + Math.sin(time * 0.03) * 0.18,
    );
    camera.position.lerp(target, 0.018);
    camera.lookAt(0, 0, -2);
  });

  return null;
}

function Scene() {
  return (
    <>
      <fog attach="fog" args={["#020617", 9, 24]} />
      <ambientLight intensity={0.55} color="#CBD5E1" />
      <directionalLight position={[5, 8, 6]} intensity={1.1} color="#E0F2FE" />
      <pointLight position={[-6, 2, 2]} intensity={18} color="#00D4FF" distance={18} />
      <pointLight position={[6, -3, 0]} intensity={14} color="#8B5CF6" distance={18} />

      <Sparkles
        count={110}
        scale={[24, 15, 20]}
        size={1.1}
        speed={0.08}
        opacity={0.22}
        color="#94A3B8"
        noise={1}
      />

      <NetworkLayer layer="background" />
      <NetworkLayer layer="midground" />
      <NetworkLayer layer="foreground" />
      <CameraRig />
    </>
  );
}

export default function NeuralNetworkCanvas() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8.5], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Scene />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_20%,rgba(2,6,23,0.42)_72%,rgba(2,6,23,0.88)_100%)]" />
    </div>
  );
}
