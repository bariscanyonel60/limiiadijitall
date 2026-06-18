"use client";

import { Environment, ScrollControls } from "@react-three/drei";
import { CinematicCamera } from "./CinematicCamera";
import { HouseModel } from "./HouseModel";
import { OverlayKatmani } from "./OverlayKatmani";

/**
 * Canvas içindeki ana sahne.
 * Model sabit kalır; kamera scroll ile hareket eder.
 */
export function HouseScene() {
  return (
    <>
      {/* Arka plan & atmosfer */}
      <color attach="background" args={["#0b1220"]} />
      <fog attach="fog" args={["#0b1220", 18, 50]} />

      {/* HDR çevre aydınlatması — city | apartment preset */}
      <Environment preset="apartment" />

      <ambientLight intensity={0.35} />
      <directionalLight
        position={[12, 18, 8]}
        intensity={1.15}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      {/*
        pages={5}  → sanal scroll yüksekliği 5 × viewport
        damping    → akıcı, sürtünmeli kaydırma hissi
      */}
      <ScrollControls pages={5} damping={0.1}>
        {/* Model ve kamera Scroll dışında — sadece kamera offset ile hareket eder */}
        <HouseModel />
        <CinematicCamera />
        <OverlayKatmani />
      </ScrollControls>
    </>
  );
}
