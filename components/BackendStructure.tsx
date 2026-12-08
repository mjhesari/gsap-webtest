"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, range, lerp } from "@/lib/scrollState";
import { chapterRange } from "@/lib/story";

const APPEAR = chapterRange("backend");
const APPROACH = chapterRange("approach");
const MERGE = chapterRange("core");

const BLOCKS = [
  { pos: [0, 0, 0], size: [1.1, 0.5, 1.1] },
  { pos: [0, 0.6, 0], size: [0.9, 0.4, 0.9] },
  { pos: [0.15, 1.15, 0.1], size: [0.7, 0.35, 0.7] },
  { pos: [-0.2, -0.55, -0.1], size: [1.0, 0.4, 1.0] },
];

export default function BackendStructure() {
  const group = useRef<THREE.Group>(null);

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#6b7280",
        emissive: "#374151",
        emissiveIntensity: 0.25,
        roughness: 0.35,
        metalness: 0.7,
      }),
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const p = scrollState.progress;

    const appearT = range(p, APPEAR[0], APPEAR[1] - APPEAR[0]);
    const approachT = range(p, APPROACH[0], APPROACH[1] - APPROACH[0]);
    const mergeT = range(p, MERGE[0], MERGE[1] - MERGE[0]);

    const baseX = lerp(-6, -2.6, appearT);
    const approachedX = lerp(baseX, -0.4, approachT);
    const mergedX = lerp(approachedX, 0, mergeT);
    const scale = lerp(0, 1, appearT) * lerp(1, 0.001, mergeT);

    group.current.position.x = mergedX;
    group.current.scale.setScalar(scale);
    group.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <group ref={group}>
      {BLOCKS.map((b, i) => (
        <mesh key={i} position={b.pos as [number, number, number]} material={material}>
          <boxGeometry args={b.size as [number, number, number]} />
        </mesh>
      ))}
    </group>
  );
}
