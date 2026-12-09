"use client";

import React, { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export type PortfolioCanvasVariant = "a" | "b";

interface Palette {
  background: string;
  fog: string;
  gridMajor: string;
  gridMinor: string;
  plane: string;
  nodeColors: string[];
  ambient: string;
  directional: string;
  pointA: string;
  pointB: string;
  sparkleA: string;
  sparkleB: string;
  vignette: string;
}

const palettes: Record<PortfolioCanvasVariant, Palette> = {
  a: {
    background: "#2B020C",
    fog: "#2B020C",
    gridMajor: "#9F1239",
    gridMinor: "#4A0414",
    plane: "#2B020C",
    nodeColors: ["#E11D48", "#FDA4AF", "#FBBF24", "#BE123C", "#FB7185"],
    ambient: "#FFE4E6",
    directional: "#FFE4E6",
    pointA: "#E11D48",
    pointB: "#800020",
    sparkleA: "#FDA4AF",
    sparkleB: "#FBBF24",
    vignette:
      "radial-gradient(circle at 50% 40%, transparent 35%, rgba(43, 2, 12, 0.78) 100%)",
  },
  b: {
    background: "#050816",
    fog: "#050816",
    gridMajor: "#1D4ED8",
    gridMinor: "#172554",
    plane: "#050816",
    nodeColors: ["#22D3EE", "#818CF8", "#C084FC", "#38BDF8", "#2DD4BF"],
    ambient: "#E0F2FE",
    directional: "#EEF2FF",
    pointA: "#06B6D4",
    pointB: "#7C3AED",
    sparkleA: "#67E8F9",
    sparkleB: "#C4B5FD",
    vignette:
      "radial-gradient(circle at 50% 40%, transparent 30%, rgba(5, 8, 22, 0.82) 100%)",
  },
};

interface SceneProps {
  scrollProgress: number;
  mousePos: { x: number; y: number };
  variant: PortfolioCanvasVariant;
}

function PerspectiveGridFloor({ palette }: { palette: Palette }) {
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
        args={[40, 40, palette.gridMajor, palette.gridMinor]}
        position={[0, 0, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshBasicMaterial color={palette.plane} transparent opacity={0.82} />
      </mesh>
    </group>
  );
}

function DepthNodes({
  scrollProgress,
  palette,
  variant,
}: {
  scrollProgress: number;
  palette: Palette;
  variant: PortfolioCanvasVariant;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    const count = variant === "b" ? 24 : 18;
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const radius = 3.8 + (i % 4) * 1.1;
      const y = ((i % 5) - 2) * 0.9;
      return {
        position: [Math.cos(angle) * radius, y, Math.sin(angle) * radius - 2] as [
          number,
          number,
          number,
        ],
        color: palette.nodeColors[i % palette.nodeColors.length],
        size: 0.06 + (i % 3) * 0.035,
      };
    });
  }, [palette, variant]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (0.04 + scrollProgress * 0.08);
    }
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, idx) => (
        <Float
          key={idx}
          speed={1.2 + (idx % 3) * 0.3}
          rotationIntensity={0.4}
          floatIntensity={0.5}
        >
          <mesh position={node.position}>
            {variant === "b" ? (
              <icosahedronGeometry args={[node.size * 1.25, 0]} />
            ) : (
              <octahedronGeometry args={[node.size, 0]} />
            )}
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

function Scene({ scrollProgress, mousePos, variant }: SceneProps) {
  const palette = palettes[variant];

  return (
    <>
      <color attach="background" args={[palette.background]} />
      <fog attach="fog" args={[palette.fog, 5, 16]} />

      <ambientLight intensity={0.45} color={palette.ambient} />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.0}
        color={palette.directional}
      />
      <pointLight position={[-4, 2, 2]} intensity={1.6} color={palette.pointA} />
      <pointLight position={[4, -1, 2]} intensity={1.4} color={palette.pointB} />

      <Sparkles
        count={100}
        scale={[14, 8, 12]}
        size={1.6}
        speed={0.22}
        opacity={0.45}
        color={palette.sparkleA}
      />
      <Sparkles
        count={60}
        scale={[16, 10, 14]}
        size={2.0}
        speed={0.16}
        opacity={0.3}
        color={palette.sparkleB}
      />

      <PerspectiveGridFloor palette={palette} />
      <DepthNodes
        scrollProgress={scrollProgress}
        palette={palette}
        variant={variant}
      />
      <CameraRig
        scrollProgress={scrollProgress}
        mousePos={mousePos}
        variant={variant}
      />
    </>
  );
}

export default function PortfolioCanvas({
  variant = "a",
}: {
  variant?: PortfolioCanvasVariant;
}) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const palette = palettes[variant];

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
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.3, 6.0], fov: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Scene
          scrollProgress={scrollProgress}
          mousePos={mousePos}
          variant={variant}
        />
      </Canvas>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: palette.vignette }}
      />
    </div>
  );
}
