"use client";

import { Loader } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { HouseScene } from "./HouseScene";

/**
 * Tam ekran R3F Canvas — yalnızca istemci tarafında mount edilir.
 * page.tsx içinde next/dynamic + ssr:false ile import edin.
 */
export function SceneWrapper() {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0b1220]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [12, 2.2, 14], fov: 42, near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={null}>
          <HouseScene />
        </Suspense>
      </Canvas>

      {/* Model / HDR yüklenirken gösterilir */}
      <Loader
        containerStyles={{
          background: "rgba(11, 18, 32, 0.92)",
        }}
        innerStyles={{
          width: "280px",
          height: "2px",
          background: "rgba(255,255,255,0.12)",
        }}
        barStyles={{
          background: "linear-gradient(90deg, #34d399, #a7f3d0)",
        }}
        dataInterpolation={(p) => `Aevum Troia yükleniyor ${p.toFixed(0)}%`}
      />

      {/* Scroll ipucu */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
        <p className="animate-pulse text-xs font-medium uppercase tracking-[0.3em] text-white/40">
          Keşfetmek için kaydırın
        </p>
      </div>
    </div>
  );
}
