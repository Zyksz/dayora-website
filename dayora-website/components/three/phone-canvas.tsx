"use client";

import { useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, Lightformer, RoundedBox, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// drei <Html transform> maps 40 CSS px to 1 world unit (distanceFactor 10 / 400).
const PX = 1 / 40;
const SCREEN_W = 248 * PX;
const SCREEN_H = 494 * PX;
const BODY_W = SCREEN_W + 16 * PX;
const BODY_H = SCREEN_H + 16 * PX;
const DEPTH = 0.62;

/**
 * The phone model. On the site it leans towards the pointer; in the Remotion
 * video `rotation` is passed in per frame instead (no time-based motion there).
 */
export function PhoneModel({ children, rotation }: { children: ReactNode; rotation?: [number, number, number] }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g || rotation) return;
    const targetY = -0.28 + state.pointer.x * 0.38;
    const targetX = 0.06 - state.pointer.y * 0.22;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, delta);
  });

  return (
    <group ref={group} rotation={rotation ?? [0.06, -0.28, 0.05]}>
      {/* Body */}
      <RoundedBox args={[BODY_W, BODY_H, DEPTH]} radius={0.9} smoothness={8}>
        <meshPhysicalMaterial color="#2b2630" roughness={0.32} metalness={0.55} clearcoat={1} clearcoatRoughness={0.18} />
      </RoundedBox>
      {/* Pastel metal rim */}
      <RoundedBox args={[BODY_W + 0.06, BODY_H + 0.06, DEPTH * 0.55]} radius={0.92} smoothness={8}>
        <meshPhysicalMaterial color="#e9b9c8" roughness={0.25} metalness={0.9} clearcoat={1} />
      </RoundedBox>
      {/* Side buttons */}
      <mesh position={[BODY_W / 2 + 0.05, 2.1, 0]}>
        <boxGeometry args={[0.08, 1.3, 0.22]} />
        <meshStandardMaterial color="#d9a7b8" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[-BODY_W / 2 - 0.05, 2.6, 0]}>
        <boxGeometry args={[0.08, 0.8, 0.22]} />
        <meshStandardMaterial color="#d9a7b8" metalness={0.9} roughness={0.25} />
      </mesh>
      <mesh position={[-BODY_W / 2 - 0.05, 1.5, 0]}>
        <boxGeometry args={[0.08, 0.8, 0.22]} />
        <meshStandardMaterial color="#d9a7b8" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* Screen glass */}
      <mesh position={[0, 0, DEPTH / 2 + 0.002]}>
        <planeGeometry args={[SCREEN_W, SCREEN_H]} />
        <meshBasicMaterial color="#fffaf7" />
      </mesh>
      {/* Live DOM screen */}
      <Html transform position={[0, 0, DEPTH / 2 + 0.01]} distanceFactor={10} zIndexRange={[5, 0]} className="phone3d-screen" pointerEvents="none">
        <div className="phone3d-screen-inner">
          <div className="phone-island" />
          {children}
        </div>
      </Html>
    </group>
  );
}

export default function PhoneCanvas({ children, onReady }: { children: ReactNode; onReady?: () => void }) {
  return (
    <Canvas
      className="phone-canvas"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 27], fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={() => onReady?.()}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 8, 10]} intensity={1.4} />
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.8}>
        <PhoneModel>{children}</PhoneModel>
      </Float>
      <ContactShadows position={[0, -7.6, 0]} opacity={0.28} scale={18} blur={2.8} far={10} color="#7a5566" />
      <Environment resolution={256}>
        <Lightformer intensity={2.2} position={[0, 6, 8]} scale={[12, 4, 1]} color="#fff3f6" />
        <Lightformer intensity={1.6} position={[-8, 0, 4]} rotation-y={Math.PI / 2} scale={[10, 6, 1]} color="#f4c2d2" />
        <Lightformer intensity={1.4} position={[8, -2, 4]} rotation-y={-Math.PI / 2} scale={[10, 6, 1]} color="#cfc2f5" />
      </Environment>
    </Canvas>
  );
}
