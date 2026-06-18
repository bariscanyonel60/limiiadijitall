import * as THREE from "three";

/**
 * Sinematik kamera rotası — CatmullRomCurve3 için kontrol noktaları.
 * Modelinize göre bu koordinatları Blender/Three.js editöründe ayarlayın.
 *
 * Sıra: giriş → hol → sağa dönüş → salon
 */
export const CAMERA_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(12, 2.2, 14), // Dış giriş — genel görünüm
  new THREE.Vector3(6, 1.7, 8), // Hol / antre
  new THREE.Vector3(2, 1.6, 4), // Koridorda sağa dönüş
  new THREE.Vector3(-1.5, 1.5, 0.5), // Salon merkezi
];

/** Kameranın eğri üzerinde ne kadar ileriye baktığı (0–1) */
export const CAMERA_LOOK_AHEAD = 0.06;

/** Catmull-Rom eğri gerilimi — düşük = daha yumuşak virajlar */
export const CAMERA_CURVE_TENSION = 0.35;
