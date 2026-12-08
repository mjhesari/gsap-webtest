"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, lerp, range } from "@/lib/scrollState";
import {
  chapters,
  chapterAtProgress,
  chapterPresence,
  skillsForChapter,
  chapterRange,
} from "@/lib/story";
import { createSkillTexture, skillBadgeSize } from "@/lib/skillTexture";

const ORBIT_RADIUS = 1.55;
const CONTACT = chapterRange("contact");

type BadgeData = {
  key: string;
  chapterId: string;
  label: string;
  angle: number;
  radius: number;
  size: [number, number];
  texture: THREE.CanvasTexture;
};

export default function SkillOrbit() {
  const groupRef = useRef<THREE.Group>(null);
  const materialsRef = useRef<Map<string, THREE.MeshBasicMaterial>>(new Map());
  const meshesRef = useRef<Map<string, THREE.Mesh>>(new Map());

  const badges = useMemo(() => {
    const list: BadgeData[] = [];
    for (const ch of chapters) {
      const labels = skillsForChapter(ch);
      labels.forEach((label, i) => {
        list.push({
          key: `${ch.id}-${label}`,
          chapterId: ch.id,
          label,
          angle: (i / labels.length) * Math.PI * 2 - Math.PI / 2,
          radius: ORBIT_RADIUS + (i % 2) * 0.2,
          size: skillBadgeSize(label),
          texture: createSkillTexture(label),
        });
      });
    }
    return list;
  }, []);

  useFrame((state) => {
    const p = scrollState.progress;
    const active = chapterAtProgress(p);
    const contactT = range(p, CONTACT[0], CONTACT[1] - CONTACT[0]);
    const spin = state.clock.elapsedTime * 0.2;
    const activeLabels = skillsForChapter(active);

    for (const badge of badges) {
      const mesh = meshesRef.current.get(badge.key);
      const material = materialsRef.current.get(badge.key);
      if (!mesh || !material) continue;

      const isActive = badge.chapterId === active.id;
      const index = isActive ? activeLabels.indexOf(badge.label) : -1;
      const stagger = isActive ? index * 0.06 : 0;
      const presence = isActive ? Math.max(0, chapterPresence(p, active) - stagger) : 0;

      const a = badge.angle + spin;
      mesh.position.set(
        Math.cos(a) * badge.radius,
        Math.sin(a) * badge.radius * 0.52,
        0.4 + Math.sin(a * 2 + index) * 0.06
      );

      mesh.rotation.set(0, 0, 0);
      mesh.lookAt(mesh.position.x * 2, mesh.position.y * 2, mesh.position.z + 2);

      material.opacity = presence * lerp(1, 0.92, contactT);
      mesh.scale.setScalar(0.85 + presence * 0.15);
    }
  });

  return (
    <group ref={groupRef}>
      {badges.map((badge) => (
        <mesh
          key={badge.key}
          ref={(el) => {
            if (el) meshesRef.current.set(badge.key, el);
          }}
          renderOrder={2}
        >
          <planeGeometry args={[badge.size[0], badge.size[1]]} />
          <meshBasicMaterial
            ref={(el) => {
              if (el) materialsRef.current.set(badge.key, el);
            }}
            map={badge.texture}
            transparent
            opacity={0}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
