"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface SceneProps {
  scrollProgress: number;
  mousePos: { x: number; y: number };
}

function PerspectiveGridFloor() {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.z = (state.clock.getElapsedTime() * 0.5) % 2;
    }
  });

  return (
    <group position={[0, -2.2, 0]}>
      <gridHelper
        ref={gridRef}
        args={[40, 40, "#9F1239", "#4A0414"]}
        position={[0, 0, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshBasicMaterial color="#2B020C" transparent opacity={0.82} />
      </mesh>
    </group>
  );
}

function DepthNodes({ scrollProgress }: { scrollProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    const colors = ["#E11D48", "#FDA4AF", "#FBBF24", "#BE123C", "#FB7185"];
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const radius = 3.8 + (i % 4) * 1.1;
      const y = ((i % 5) - 2) * 0.9;
      return {
        position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius - 2] as [
          number,
          number,
          number,
        ],
        color: colors[i % colors.length],
        size: 0.06 + (i % 3) * 0.035,
      };
    });
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (0.04 + scrollProgress * 0.08);
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, idx) => (
        <Float key={idx} speed={1.2 + (idx % 3) * 0.3} rotationIntensity={0.4} floatIntensity={0.5}>
          <mesh position={node.position}>
            <octahedronGeometry args={[node.size, 0]} />
            <meshStandardMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.45}
              roughness={0.25}
              metalness={0.65}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function CameraRig({ scrollProgress, mousePos }: SceneProps) {
  const { camera } = useThree();
  const targetPos = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const angle = scrollProgress * Math.PI * 0.5;
    const camX = Math.sin(angle) * 1.2 + mousePos.x * 0.4;
    const camY = 0.3 - scrollProgress * 0.4 + mousePos.y * 0.2;
    const camZ = 6.0 - Math.sin(scrollProgress * Math.PI) * 1.0;

    targetPos.set(camX, camY, camZ);
    camera.position.lerp(targetPos, 0.045);
    camera.lookAt(0, 0, -1);
  });

  return null;
}

function Scene({ scrollProgress, mousePos }: SceneProps) {
  return (
    <>
      <color attach="background" args={["#2B020C"]} />
      <fog attach="fog" args={["#2B020C", 5, 16]} />

      <ambientLight intensity={0.45} color="#FFE4E6" />
      <directionalLight position={[4, 6, 4]} intensity={1.0} color="#FFE4E6" />
      <pointLight position={[-4, 2, 2]} intensity={1.6} color="#E11D48" />
      <pointLight position={[4, -1, 2]} intensity={1.4} color="#800020" />

      <Sparkles count={100} scale={[14, 8, 12]} size={1.6} speed={0.22} opacity={0.45} color="#FDA4AF" />
      <Sparkles count={60} scale={[16, 10, 14]} size={2.0} speed={0.16} opacity={0.3} color="#FBBF24" />

      <PerspectiveGridFloor />
      <DepthNodes scrollProgress={scrollProgress} />
      <CameraRig scrollProgress={scrollProgress} mousePos={mousePos} />
    </>
  );
}

export default function PortfolioCanvas() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      setMousePos({ x, y });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.3, 6.0], fov: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Scene scrollProgress={scrollProgress} mousePos={mousePos} />
      </Canvas>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, transparent 35%, rgba(43, 2, 12, 0.78) 100%)",
        }}
      />
    </div>
  );
}
