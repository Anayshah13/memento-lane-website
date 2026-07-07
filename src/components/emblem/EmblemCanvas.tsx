"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import type { EmblemParams } from "../../lib/emblem/params";
import { useEmblemGeometry } from "./useEmblemGeometry";

const VIEW_WIDTH = 100; // emblem is normalized to fit this apparent box
const VIEW_HEIGHT = 72;

function EmblemMeshes({ params }: { params: EmblemParams }) {
  const { build } = useEmblemGeometry(params);
  const scale = build
    ? Math.min(VIEW_WIDTH / build.widthMm, VIEW_HEIGHT / build.heightMm)
    : 1;
  if (!build) return null;
  return (
    <group scale={scale} position-z={(-build.depthMm * scale) / 2}>
      {build.parts.map((geometry, i) => (
        <mesh key={i} geometry={geometry}>
          <meshStandardMaterial color="#f2f0ec" roughness={0.38} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}

function webglAvailable(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function EmblemCanvas({
  params,
  autoRotate = false,
  interactive = true,
  className = "",
}: {
  params: EmblemParams;
  autoRotate?: boolean;
  interactive?: boolean;
  className?: string;
}) {
  const hasWebgl = useMemo(() => webglAvailable(), []);

  if (!hasWebgl) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <p className="max-w-xs text-center font-display text-3xl text-cream/80">
          {params.initials} · {params.name}
        </p>
      </div>
    );
  }

  return (
    <Canvas
      className={className}
      camera={{ position: [0, 15, 165], fov: 40 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[80, 120, 140]} intensity={2.2} />
      <directionalLight position={[-100, 20, 60]} intensity={0.7} color="#ed7fb8" />
      <directionalLight position={[40, -60, -120]} intensity={0.9} color="#8fb0ff" />
      <EmblemMeshes params={params} />
      <OrbitControls
        enabled={interactive}
        enableZoom={false}
        enablePan={false}
        autoRotate={autoRotate}
        autoRotateSpeed={1.4}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={(3 * Math.PI) / 4}
      />
    </Canvas>
  );
}
