"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState, range, lerp } from "@/lib/scrollState";
import { chapterRange } from "@/lib/story";
import SkillOrbit from "@/components/SkillOrbit";

const CONTACT = chapterRange("contact");
const ACCENT = "#4f7cff";
const LANTERN = "#ffb347";
const LOGO_PATH = "/mj-logo.png";

const LOGO_W = 1.08;
const LOGO_H = 1.28;

const accentColor = new THREE.Color(ACCENT);
const lanternColor = new THREE.Color(LANTERN);

// Logo journey: alone in void → into backend → into frontend → pulled to center → unified core → lantern
const LOGO_KEYFRAMES: [number, number, number, number, number][] = [
  [0, 0, 0, 0.6, 1.18],       // intro — alone in center
  [0.15, -2.0, 0, 0.45, 0.9], // enters backend stack
  [0.4, 2.0, 0, 0.45, 0.88],  // enters frontend structure
  [0.55, 0, 0, 0.25, 0.78],   // pulled back as structures approach
  [0.65, 0, 0, 0.1, 0.95],    // absorbed — unified luminous core
  [0.75, 0, 0, 0.1, 0.95],    // holds through projects
  [0.9, 0, 0, 0.15, 0.62],    // lantern — calm pulse
  [1, 0, 0, 0.15, 0.62],
];

function sampleKeyframes(
  p: number,
  frames: [number, number, number, number, number][]
): { x: number; y: number; z: number; scale: number } {
  for (let i = 0; i < frames.length - 1; i++) {
    const [t0, x0, y0, z0, s0] = frames[i];
    const [t1, x1, y1, z1, s1] = frames[i + 1];
    if (p >= t0 && p <= t1) {
      const t = range(p, t0, t1 - t0);
      return {
        x: lerp(x0, x1, t),
        y: lerp(y0, y1, t),
        z: lerp(z0, z1, t),
        scale: lerp(s0, s1, t),
      };
    }
  }
  const last = frames[frames.length - 1];
  return { x: last[1], y: last[2], z: last[3], scale: last[4] };
}

function knockOutBlackBackground(source: THREE.Texture) {
  const img = source.image as HTMLImageElement;
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);

  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < data.length; i += 4) {
    const lum = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
    if (lum < 28) data[i + 3] = 0;
  }
  ctx.putImageData(new ImageData(data, width, height), 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function Core() {
  const logoGroupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const lanternRef = useRef<THREE.Mesh>(null);
  const glowMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const lanternMaterial = useRef<THREE.MeshPhysicalMaterial>(null);
  const logoMaterial = useRef<THREE.MeshBasicMaterial>(null);

  const [logoTexture, setLogoTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      LOGO_PATH,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        setLogoTexture(knockOutBlackBackground(tex));
      },
      undefined,
      () => setLogoTexture(null)
    );
  }, []);

  useFrame((state) => {
    const p = scrollState.progress;
    const contactT = range(p, CONTACT[0], CONTACT[1] - CONTACT[0]);

    const target = sampleKeyframes(p, LOGO_KEYFRAMES);
    const calmPulse = 1 + Math.sin(state.clock.elapsedTime * 0.7) * 0.06;
    const idlePulse = 1 + Math.sin(state.clock.elapsedTime * 1.3) * 0.04;
    const pulse = lerp(idlePulse, calmPulse, contactT);

    if (logoGroupRef.current) {
      logoGroupRef.current.position.set(target.x, target.y, target.z);
      logoGroupRef.current.scale.setScalar(target.scale * pulse);
      logoGroupRef.current.rotation.y = state.clock.elapsedTime * lerp(0.06, 0.025, contactT);
    }

    if (glowRef.current && glowMaterial.current) {
      const glowStrength = lerp(0.14, 0.1, contactT);
      glowMaterial.current.opacity = glowStrength * pulse;
      glowMaterial.current.color.lerpColors(accentColor, lanternColor, contactT);
    }

    if (lanternRef.current && lanternMaterial.current) {
      lanternRef.current.scale.y = lerp(0.001, 1.35, contactT);
      lanternMaterial.current.opacity = contactT * 0.35;
    }

    if (logoMaterial.current) {
      logoMaterial.current.opacity = 1;
    }
  });

  return (
    <group>
      {/* Lantern shell — contact chapter */}
      <mesh ref={lanternRef} position={[0, -0.15, 0]} scale={[1, 0.001, 1]}>
        <cylinderGeometry args={[0.85, 0.65, 1.6, 24, 1, true]} />
        <meshPhysicalMaterial
          ref={lanternMaterial}
          color={LANTERN}
          transparent
          opacity={0}
          roughness={0.05}
          metalness={0}
          transmission={0.85}
          thickness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Logo + soft glow — visible from scroll 0 */}
      <group ref={logoGroupRef}>
        <mesh ref={glowRef}>
          <sphereGeometry args={[0.85, 20, 20]} />
          <meshBasicMaterial
            ref={glowMaterial}
            color={ACCENT}
            transparent
            opacity={0.14}
            depthWrite={false}
          />
        </mesh>

        {logoTexture && (
          <mesh>
            <planeGeometry args={[LOGO_W, LOGO_H]} />
            <meshBasicMaterial
              ref={logoMaterial}
              map={logoTexture}
              transparent
              opacity={1}
              toneMapped={false}
              depthWrite={false}
            />
          </mesh>
        )}

        <SkillOrbit />
      </group>

    </group>
  );
}
