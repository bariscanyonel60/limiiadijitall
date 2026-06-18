"use client";

import { useScroll } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import {
  CAMERA_CURVE_TENSION,
  CAMERA_LOOK_AHEAD,
  CAMERA_WAYPOINTS,
} from "./camera-path";

/**
 * Scroll offset'ine göre kamerayı Catmull-Rom eğrisi üzerinde kaydırır.
 * ScrollControls içinde render edilmelidir (useScroll erişimi için).
 */
export function CinematicCamera() {
  const scroll = useScroll();
  const { camera } = useThree();

  const lookAtTarget = useRef(new THREE.Vector3());

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        CAMERA_WAYPOINTS,
        false,
        "catmullrom",
        CAMERA_CURVE_TENSION,
      ),
    [],
  );

  useFrame(() => {
    // scroll.offset: 0 (üst) → 1 (alt) — damping ScrollControls'ta uygulanır
    const t = THREE.MathUtils.clamp(scroll.offset, 0, 1);

    const position = curve.getPointAt(t);
    camera.position.copy(position);

    // Rotanın biraz ilerisine bak — sinematik “ileri sürüş” hissi
    const lookT = THREE.MathUtils.clamp(t + CAMERA_LOOK_AHEAD, 0, 1);
    curve.getPointAt(lookT, lookAtTarget.current);
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}
