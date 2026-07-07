"use client";

import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import { COLORS, type EmblemParams } from "../../lib/emblem/params";
import { useEmblemGeometry } from "./useEmblemGeometry";

const VIEW_WIDTH = 100;
const VIEW_HEIGHT = 72;

function EmblemMeshes({ params }: { params: EmblemParams }) {
  const { preview } = useEmblemGeometry(params);
  const bodyHex = COLORS[params.color].hex;
  const nameHex = COLORS[params.nameColor].hex;

  // Fit the whole composition (body + inlay + topper) so a tall topper never clips.
  const fit = useMemo(() => {
    if (!preview) return null;
    const box = new THREE.Box3();
    for (const g of [preview.body, preview.inlay, preview.topper]) {
      if (!g) continue;
      g.computeBoundingBox();
      box.union(g.boundingBox!);
    }
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = Math.min(VIEW_WIDTH / size.x, VIEW_HEIGHT / size.y);
    return { scale, center };
  }, [preview]);

  if (!preview || !fit) return null;

  return (
    <group
      scale={fit.scale}
      position={[-fit.center.x * fit.scale, -fit.center.y * fit.scale, -fit.center.z * fit.scale]}
    >
      <mesh geometry={preview.body} castShadow receiveShadow>
        <meshStandardMaterial color={bodyHex} roughness={0.45} metalness={0.04} />
      </mesh>
      {preview.inlay && (
        <mesh geometry={preview.inlay} castShadow receiveShadow renderOrder={1}>
          <meshStandardMaterial
            color={nameHex}
            roughness={0.32}
            metalness={0.06}
            polygonOffset
            polygonOffsetFactor={-2}
            polygonOffsetUnits={-2}
          />
        </mesh>
      )}
      {preview.topper && (
        <mesh geometry={preview.topper} castShadow receiveShadow>
          <meshStandardMaterial color={bodyHex} roughness={0.5} metalness={0.03} />
        </mesh>
      )}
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
      camera={{ position: [0, 8, 148], fov: 36 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      shadows
    >
      <ambientLight intensity={0.35} />
      <hemisphereLight intensity={0.55} groundColor="#1a1520" color="#fff5f0" />
      <directionalLight
        position={[70, 90, 120]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-90, 30, 50]} intensity={0.65} color="#ed7fb8" />
      <directionalLight position={[30, -40, -90]} intensity={0.5} color="#8fb0ff" />
      <EmblemMeshes params={params} />
      <ContactShadows
        position={[0, -36, 0]}
        opacity={0.45}
        scale={120}
        blur={2.5}
        far={80}
        color="#000000"
      />
      <OrbitControls
        enabled={interactive}
        enableZoom={false}
        enablePan={false}
        autoRotate={autoRotate}
        autoRotateSpeed={1.2}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={(2.8 * Math.PI) / 5}
      />
    </Canvas>
  );
}
