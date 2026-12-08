"use client";

import { Canvas } from "@react-three/fiber";
import BackendStructure from "@/components/BackendStructure";
import FrontendStructure from "@/components/FrontendStructure";
import Core from "@/components/Core";
import Particles from "@/components/Particles";
import CameraRig from "@/components/CameraRig";

export default function Scene() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 9], fov: 45 }}
      >
        <color attach="background" args={["#0a0a0c"]} />
        <fog attach="fog" args={["#0a0a0c", 14, 28]} />

        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 5, 3]} intensity={1.4} />
        <pointLight position={[0, 0, 0]} color="#4f7cff" intensity={3} distance={12} />

        <Particles />
        <BackendStructure />
        <FrontendStructure />
        <Core />
        <CameraRig />
      </Canvas>
    </div>
  );
}
