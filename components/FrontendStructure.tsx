"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, range, lerp } from "@/lib/scrollState";
import { chapterRange } from "@/lib/story";

const APPEAR = chapterRange("frontend");
const APPROACH = chapterRange("approach");
const MERGE = chapterRange("core");

export default function FrontendStructure() {
  const group = useRef<THREE.Group>(null);

  const glassMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c8d4ff",
        transparent: true,
        opacity: 0.35,
        roughness: 0.15,
        metalness: 0.1,
        emissive: "#4f7cff",
        emissiveIntensity: 0.15,
      }),
    []
  );

  const wireMaterial = useMemo(
    () => new THREE.LineBasicMaterial({ color: "#e8e8e6", transparent: true, opacity: 0.9 }),
    []
  );

  useFrame((state) => {
    if (!group.current) return;
    const p = scrollState.progress;

    const appearT = range(p, APPEAR[0], APPEAR[1] - APPEAR[0]);
    const approachT = range(p, APPROACH[0], APPROACH[1] - APPROACH[0]);
    const mergeT = range(p, MERGE[0], MERGE[1] - MERGE[0]);

    const baseX = lerp(6, 2.6, appearT);
    const approachedX = lerp(baseX, 0.4, approachT);
    const mergedX = lerp(approachedX, 0, mergeT);
    const scale = lerp(0, 1, appearT) * lerp(1, 0.001, mergeT);

    group.current.position.x = mergedX;
    group.current.scale.setScalar(scale);
    group.current.rotation.y = -state.clock.elapsedTime * 0.08;
  });

  const edges = useMemo(() => new THREE.BoxGeometry(1.6, 1.6, 1.6), []);

  return (
    <group ref={group}>
      <mesh material={glassMaterial}>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
      </mesh>
      <lineSegments material={wireMaterial}>
        <edgesGeometry args={[edges]} />
      </lineSegments>
    </group>
  );
}
