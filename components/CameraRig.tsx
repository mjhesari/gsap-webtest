"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, range, lerp } from "@/lib/scrollState";
import { cameraKeyframes } from "@/lib/story";

const KEYFRAMES = cameraKeyframes();

function sampleKeyframes(p: number) {
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    const [t0, x0, y0, z0] = KEYFRAMES[i];
    const [t1, x1, y1, z1] = KEYFRAMES[i + 1];
    if (p >= t0 && p <= t1) {
      const t = range(p, t0, t1 - t0);
      return {
        x: lerp(x0, x1, t),
        y: lerp(y0, y1, t),
        z: lerp(z0, z1, t),
      };
    }
  }
  const last = KEYFRAMES[KEYFRAMES.length - 1];
  return { x: last[1], y: last[2], z: last[3] };
}

export default function CameraRig() {
  const { camera } = useThree();
  const current = new THREE.Vector3(0, 0, 9);

  useFrame(() => {
    const target = sampleKeyframes(scrollState.progress);
    current.set(target.x, target.y, target.z);
    camera.position.lerp(current, 0.06);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
