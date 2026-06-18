"use client";

import dynamic from "next/dynamic";

/**
 * Three.js tarayıcı API'leri gerektirir — dynamic import + ssr:false
 * yalnızca Client Component içinde kullanılabilir (Next.js 16).
 */
const SceneWrapper = dynamic(
  () =>
    import("@/components/aevum-troia/SceneWrapper").then(
      (mod) => mod.SceneWrapper,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-screen w-full items-center justify-center bg-[#0b1220] text-sm uppercase tracking-[0.25em] text-white/50">
        Sahne hazırlanıyor…
      </div>
    ),
  },
);

export function AevumTroiaClient() {
  return (
    <main className="h-screen w-full">
      <SceneWrapper />
    </main>
  );
}
