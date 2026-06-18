"use client";

import { Center, useGLTF } from "@react-three/drei";
import { Component, type ReactNode, useEffect, useMemo } from "react";
import { Mesh, type Group } from "three";

/** GLB yüklenemezse gösterilen geçici yer tutucu */
function PlaceholderHouse() {
  return (
    <group>
      <mesh position={[0, 1, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 2, 10]} />
        <meshStandardMaterial color="#c8b89a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.8, -1]} castShadow receiveShadow>
        <boxGeometry args={[8, 1.6, 6]} />
        <meshStandardMaterial color="#b5a48a" roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#3d4f3a" roughness={1} />
      </mesh>
    </group>
  );
}

type ErrorBoundaryProps = {
  children: ReactNode;
  fallback: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

class ModelErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const MODEL_PATH = "/models/modern_house.glb";

function LoadedHouseModel() {
  const { scene } = useGLTF(MODEL_PATH);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    clonedScene.traverse((child) => {
      if (child instanceof Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [clonedScene]);

  return (
    <Center>
      <primitive object={clonedScene as Group} scale={1} />
    </Center>
  );
}

/** /public/models/modern_house.glb dosyasını yükler */
export function HouseModel() {
  return (
    <ModelErrorBoundary fallback={<PlaceholderHouse />}>
      <LoadedHouseModel />
    </ModelErrorBoundary>
  );
}

// İsteğe bağlı: sayfa açılmadan önce ön yükleme
useGLTF.preload(MODEL_PATH);
