"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line, Sparkles } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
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
  cyan: "#22D3EE",
  sky: "#38BDF8",
  indigo: "#6366F1",
  violet: "#A855F7",
  fuchsia: "#D946EF",
};

const layerSettings: Record<
  DepthLayer,
  { count: number; z: [number, number]; size: [number, number]; opacity: number }
> = {
  background: {
    count: 58,
    z: [-15, -7],
    size: [0.03, 0.065],
    opacity: 0.34,
  },
  midground: {
    count: 44,
    z: [-7, 1],
    size: [0.045, 0.09],
    opacity: 0.62,
  },
  foreground: {
    count: 28,
    z: [1, 5],
    size: [0.065, 0.115],
    opacity: 0.96,
  },
};

function seededRandom(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function createNodes(): NetworkNode[] {
  const colors = Object.values(palette);
  const layers: DepthLayer[] = ["background", "midground", "foreground"];
  const nodes: NetworkNode[] = [];
  let seed = 29;

  layers.forEach((layer) => {
    const settings = layerSettings[layer];
    for (let i = 0; i < settings.count; i += 1) {
      seed += 1;
      const x = (seededRandom(seed) - 0.5) * (layer === "foreground" ? 17 : 24);
      seed += 1;
      const y = (seededRandom(seed) - 0.5) * (layer === "foreground" ? 10 : 14);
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
    background: 3.35,
    midground: 3.9,
    foreground: 4.35,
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
      .slice(0, node.layer === "foreground" ? 4 : 3);

    candidates.forEach(({ candidate, candidateIndex, distance }) => {
      const key = [nodeIndex, candidateIndex].sort((a, b) => a - b).join("-");
      if (seen.has(key)) return;
      seen.add(key);

      const proximity = 1 - distance / maxByLayer[node.layer];
      connections.push({
        from: node,
        to: candidate,
        opacity: 0.08 + proximity * layerSettings[node.layer].opacity * 0.58,
        color: node.color,
        phase: node.phase + candidate.phase,
      });
    });
  });

  return connections;
}

function NetworkNodeMesh({
  node,
  speedFactor,
}: {
  node: NetworkNode;
  speedFactor: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const baseY = node.position[1];
  const layerOpacity = layerSettings[node.layer].opacity;

  useFrame(({ clock }) => {
    if (!groupRef.current || !coreRef.current) return;
    const time = clock.getElapsedTime() * speedFactor;
    const amplitude = node.layer === "foreground" ? 0.2 : 0.3;

    groupRef.current.position.y =
      baseY + Math.sin(time * 0.62 + node.phase) * amplitude;
    groupRef.current.position.x =
      node.position[0] + Math.cos(time * 0.42 + node.phase) * 0.1;
    groupRef.current.rotation.y = time * 0.18 + node.phase;
    const pulse = 1 + Math.sin(time * 1.4 + node.phase) * 0.12;
    coreRef.current.scale.setScalar(pulse);
  });

  return (
    <group ref={groupRef} position={node.position}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[node.size, 16, 16]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={node.layer === "foreground" ? 4.2 : 2.8}
          roughness={0.18}
          metalness={0.2}
          transparent
          opacity={layerOpacity}
        />
      </mesh>
      <mesh scale={node.layer === "foreground" ? 5.2 : 4.1}>
        <sphereGeometry args={[node.size, 12, 12]} />
        <meshBasicMaterial
          color={node.color}
          transparent
          opacity={node.layer === "foreground" ? 0.14 : 0.08}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh scale={node.layer === "foreground" ? 8.5 : 6.8}>
        <sphereGeometry args={[node.size, 10, 10]} />
        <meshBasicMaterial
          color={node.color}
          transparent
          opacity={0.035}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function NetworkConnectionLine({
  connection,
  speedFactor,
}: {
  connection: NetworkConnection;
  speedFactor: number;
}) {
  const lineRef = useRef<React.ComponentRef<typeof Line>>(null);
  const points = useMemo(
    () => [connection.from.position, connection.to.position],
    [connection],
  );

  useFrame(({ clock }) => {
    const material = lineRef.current?.material;
    if (!material || !("opacity" in material)) return;
    const pulse =
      0.82 + Math.sin(clock.getElapsedTime() * speedFactor * 1.55 + connection.phase) * 0.18;
    material.opacity = connection.opacity * pulse;
  });

  return (
    <Line
      ref={lineRef}
      points={points}
      color={connection.color}
      lineWidth={0.8}
      transparent
      opacity={connection.opacity}
      depthWrite={false}
    />
  );
}

function NetworkLayer({
  layer,
  speedFactor,
}: {
  layer: DepthLayer;
  speedFactor: number;
}) {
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
    const time = clock.getElapsedTime() * speedFactor;
    const speed = layer === "foreground" ? 0.052 : layer === "midground" ? 0.038 : 0.026;
    const depth = layer === "foreground" ? 0.16 : layer === "midground" ? 0.11 : 0.07;

    groupRef.current.rotation.y = time * speed + pointer.x * depth;
    groupRef.current.rotation.x =
      Math.sin(time * 0.16) * 0.025 - pointer.y * depth * 0.55;
    groupRef.current.position.y = Math.sin(time * 0.24 + layer.length) * 0.14;
  });

  return (
    <group ref={groupRef}>
      {layerConnections.map((connection, index) => (
        <NetworkConnectionLine
          key={`${layer}-connection-${index}`}
          connection={connection}
          speedFactor={speedFactor}
        />
      ))}
      {layerNodes.map((node, index) => (
        <NetworkNodeMesh
          key={`${layer}-node-${index}`}
          node={node}
          speedFactor={speedFactor}
        />
      ))}
    </group>
  );
}

function ReactiveLights({ speedFactor }: { speedFactor: number }) {
  const cyanLight = useRef<THREE.PointLight>(null);
  const violetLight = useRef<THREE.PointLight>(null);
  const fuchsiaLight = useRef<THREE.PointLight>(null);

  useFrame(({ clock, pointer }) => {
    const time = clock.getElapsedTime() * speedFactor;

    if (cyanLight.current) {
      cyanLight.current.position.set(
        pointer.x * 8 + Math.sin(time * 0.5) * 2.4,
        pointer.y * 5 + Math.cos(time * 0.42) * 1.8,
        3.5,
      );
      cyanLight.current.intensity = 34 + Math.sin(time * 1.2) * 9;
    }

    if (violetLight.current) {
      violetLight.current.position.set(
        -pointer.x * 7 + Math.cos(time * 0.38) * 2.2,
        -pointer.y * 4 + Math.sin(time * 0.55) * 2,
        1.5,
      );
      violetLight.current.intensity = 30 + Math.cos(time * 1.05) * 8;
    }

    if (fuchsiaLight.current) {
      fuchsiaLight.current.position.set(
        Math.sin(time * 0.31) * 6,
        Math.cos(time * 0.27) * 4,
        -2,
      );
      fuchsiaLight.current.intensity = 20 + Math.sin(time * 0.9) * 6;
    }
  });

  return (
    <>
      <pointLight
        ref={cyanLight}
        position={[-6, 3, 3]}
        intensity={34}
        color="#22D3EE"
        distance={24}
        decay={1.4}
      />
      <pointLight
        ref={violetLight}
        position={[6, -2, 2]}
        intensity={30}
        color="#A855F7"
        distance={24}
        decay={1.4}
      />
      <pointLight
        ref={fuchsiaLight}
        position={[0, 3, -2]}
        intensity={20}
        color="#D946EF"
        distance={22}
        decay={1.5}
      />
    </>
  );
}

function CameraRig({ speedFactor }: { speedFactor: number }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 8.5));
  const desiredPosition = useRef(new THREE.Vector3(0, 0, 8.5));
  const lookAt = useRef(new THREE.Vector3(0, 0, -2));

  useEffect(() => {
    const updateScroll = () => {
      const scrollRange = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      target.current.z = 8.5 - (window.scrollY / scrollRange) * 1.4;
      lookAt.current.y = -(window.scrollY / scrollRange) * 0.8;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useFrame(({ clock, pointer }) => {
    const time = clock.getElapsedTime() * speedFactor;
    const desiredX = Math.sin(time * 0.24) * 0.34 + pointer.x * 0.72;
    const desiredY = Math.cos(time * 0.2) * 0.2 + pointer.y * 0.48 + lookAt.current.y;
    const desiredZ = target.current.z + Math.sin(time * 0.18) * 0.24;

    desiredPosition.current.set(desiredX, desiredY, desiredZ);
    camera.position.lerp(desiredPosition.current, 0.045);
    camera.lookAt(lookAt.current);
  });

  return null;
}

function Scene({ speedFactor }: { speedFactor: number }) {
  return (
    <>
      <fog attach="fog" args={["#070316", 10, 27]} />
      <ambientLight intensity={0.38} color="#DDD6FE" />
      <directionalLight position={[5, 8, 6]} intensity={0.9} color="#E0F2FE" />
      <ReactiveLights speedFactor={speedFactor} />

      <Sparkles
        count={180}
        scale={[26, 16, 22]}
        size={1.7}
        speed={0.38 * speedFactor}
        opacity={0.38}
        color="#C4B5FD"
        noise={1}
      />

      <NetworkLayer layer="background" speedFactor={speedFactor} />
      <NetworkLayer layer="midground" speedFactor={speedFactor} />
      <NetworkLayer layer="foreground" speedFactor={speedFactor} />
      <CameraRig speedFactor={speedFactor} />
    </>
  );
}

export default function NeuralNetworkCanvas() {
  const prefersReducedMotion = useReducedMotion();
  const speedFactor = prefersReducedMotion ? 0.16 : 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8.5], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Scene speedFactor={speedFactor} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_18%,rgba(7,3,22,0.38)_70%,rgba(7,3,22,0.9)_100%)]" />
    </div>
  );
}
