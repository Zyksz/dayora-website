"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import * as THREE from "three";

export type CardTemplate = {
  id: string;
  cover: [string, string];
  inside: string;
  accent: string;
  title: string;
  message: string;
  pop: "balloons" | "cake" | "hearts" | "stars";
};

export const CARD_W = 3.2;
const W = CARD_W;
const H = 4.4;

function makeTexture(draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 880;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, canvas.width, canvas.height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  const words = text.split(" ");
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > max && line) {
      ctx.fillText(line, x, y);
      line = word;
      y += lh;
    } else line = test;
  }
  ctx.fillText(line, x, y);
}

function useTextures(t: CardTemplate) {
  return useMemo(() => {
    const serif = "Georgia, 'Playfair Display', serif";
    const sans = "'DM Sans', Arial, sans-serif";
    const cover = makeTexture((ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, t.cover[0]);
      g.addColorStop(1, t.cover[1]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,.35)";
      for (let i = 0; i < 26; i++) {
        ctx.beginPath();
        ctx.arc((i * 137) % w, (i * 251) % h, 6 + (i % 4) * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.font = `italic 600 92px ${serif}`;
      wrapText(ctx, t.title, w / 2, h / 2 - 30, w - 120, 100);
      ctx.font = `700 26px ${sans}`;
      ctx.fillText("✳  MADE WITH DAYORA  ✳", w / 2, h - 80);
    });
    const left = makeTexture((ctx, w, h) => {
      ctx.fillStyle = t.inside;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = t.accent;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = 4;
      ctx.strokeRect(40, 40, w - 80, h - 80);
      ctx.globalAlpha = 1;
    });
    const right = makeTexture((ctx, w, h) => {
      ctx.fillStyle = t.inside;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#4a3a42";
      ctx.textAlign = "center";
      ctx.font = `italic 500 56px ${serif}`;
      wrapText(ctx, t.message, w / 2, 120, w - 140, 64);
      ctx.fillStyle = t.accent;
      ctx.font = `700 30px ${sans}`;
      ctx.fillText("— with love ♡", w / 2, 360);
    });
    return { cover, left, right };
  }, [t]);
}

function PopShapes({ kind, accent, open }: { kind: CardTemplate["pop"]; accent: string; open: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const k = open.current ?? 0;
    g.scale.setScalar(Math.max(0.001, k));
    g.position.y = -H / 2 + 0.1 + k * 0.1;
  });

  const colors = [accent, "#f1c27d", "#b39be8", "#8fd0b0"];
  return (
    <group ref={group}>
      {kind === "balloons" &&
        [-0.8, 0, 0.8].map((x, i) => (
          <group key={x} position={[x, 1.6 + (i % 2) * 0.45, 0.6]}>
            <mesh>
              <sphereGeometry args={[0.42, 32, 32]} />
              <meshPhysicalMaterial color={colors[i]} roughness={0.15} clearcoat={1} />
            </mesh>
            <mesh position={[0, -1.0, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 1.2]} />
              <meshStandardMaterial color="#8a7a80" />
            </mesh>
          </group>
        ))}
      {kind === "cake" && (
        <group position={[0, 0.6, 0.7]}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.9, 0.9, 0.7, 48]} />
            <meshStandardMaterial color="#fff3ea" />
          </mesh>
          <mesh position={[0, 0.72, 0]}>
            <cylinderGeometry args={[0.93, 0.93, 0.08, 48]} />
            <meshStandardMaterial color={accent} />
          </mesh>
          <mesh position={[0, 1.05, 0]}>
            <cylinderGeometry args={[0.6, 0.6, 0.55, 48]} />
            <meshStandardMaterial color="#ffe1ea" />
          </mesh>
          {[-0.25, 0, 0.25].map((x) => (
            <group key={x} position={[x, 1.5, 0]}>
              <mesh>
                <cylinderGeometry args={[0.035, 0.035, 0.35]} />
                <meshStandardMaterial color="#b39be8" />
              </mesh>
              <mesh position={[0, 0.24, 0]}>
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshBasicMaterial color="#ffc24b" />
              </mesh>
            </group>
          ))}
        </group>
      )}
      {kind === "hearts" &&
        [[-0.7, 1.6], [0.6, 2.3], [0, 1.1], [0.9, 1.2], [-0.4, 2.6]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.6]} rotation={[0, 0, Math.PI]} scale={0.32 + (i % 3) * 0.08}>
            <extrudeGeometry args={[heartShape, { depth: 0.25, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 4 }]} />
            <meshPhysicalMaterial color={i % 2 ? "#f4a4b7" : accent} roughness={0.2} clearcoat={1} />
          </mesh>
        ))}
      {kind === "stars" &&
        [[-0.8, 1.5], [0.7, 2.4], [0, 2], [0.8, 1.1], [-0.5, 2.8]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.6]} scale={0.3 + (i % 3) * 0.1}>
            <extrudeGeometry args={[starShape, { depth: 0.2, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }]} />
            <meshPhysicalMaterial color={colors[i % colors.length]} metalness={0.4} roughness={0.25} clearcoat={1} />
          </mesh>
        ))}
    </group>
  );
}

const heartShape = (() => {
  const s = new THREE.Shape();
  s.moveTo(0, 0.5);
  s.bezierCurveTo(0, 0.8, -0.5, 1, -0.9, 0.6);
  s.bezierCurveTo(-1.3, 0.1, -0.6, -0.4, 0, -1);
  s.bezierCurveTo(0.6, -0.4, 1.3, 0.1, 0.9, 0.6);
  s.bezierCurveTo(0.5, 1, 0, 0.8, 0, 0.5);
  return s;
})();

const starShape = (() => {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 0.45 : 1;
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  return s;
})();

/**
 * The card model, with its spine at x = 0. On the site it eases open/closed and follows the
 * pointer; in the Remotion video `progress` (0–1) and `tilt` are passed in per frame instead.
 */
export function CardModel({ template, open = false, progress, tilt }: { template: CardTemplate; open?: boolean; progress?: number; tilt?: [number, number] }) {
  const tex = useTextures(template);
  const hinge = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);
  const amount = useRef(progress ?? 0);

  useFrame((state, delta) => {
    amount.current = progress ?? THREE.MathUtils.damp(amount.current, open ? 1 : 0, 2.6, delta);
    const k = amount.current;
    if (hinge.current) hinge.current.rotation.y = -k * Math.PI * 0.92;
    if (root.current) {
      // Slide right while opening so the open card stays centred.
      root.current.position.x = THREE.MathUtils.lerp(0, W / 2, k);
      if (tilt) {
        root.current.rotation.set(tilt[0], tilt[1], 0);
      } else {
        root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, -0.18 + state.pointer.x * 0.25, 3, delta);
        root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, 0.08 - state.pointer.y * 0.12, 3, delta);
      }
    }
  });

  return (
    <group ref={root}>
      {/* Right (inside) panel stays still */}
      <mesh position={[W / 2, 0, 0]}>
        <boxGeometry args={[W, H, 0.04]} />
        <meshStandardMaterial attach="material-0" color={template.inside} />
        <meshStandardMaterial attach="material-1" color={template.inside} />
        <meshStandardMaterial attach="material-2" color={template.inside} />
        <meshStandardMaterial attach="material-3" color={template.inside} />
        <meshBasicMaterial attach="material-4" map={tex.right} toneMapped={false} />
        <meshStandardMaterial attach="material-5" color={template.cover[1]} />
      </mesh>
      <group position={[W / 2, 0, 0.02]}>
        <PopShapes kind={template.pop} accent={template.accent} open={amount} />
      </group>
      {/* Cover swings open around the spine (x = 0) */}
      <group ref={hinge}>
        <mesh position={[W / 2, 0, 0.05]}>
          <boxGeometry args={[W, H, 0.04]} />
          <meshStandardMaterial attach="material-0" color={template.cover[0]} />
          <meshStandardMaterial attach="material-1" color={template.cover[0]} />
          <meshStandardMaterial attach="material-2" color={template.cover[0]} />
          <meshStandardMaterial attach="material-3" color={template.cover[0]} />
          <meshStandardMaterial attach="material-4" map={tex.cover} emissiveMap={tex.cover} emissive="#ffffff" emissiveIntensity={0.35} roughness={0.7} />
          <meshBasicMaterial attach="material-5" map={tex.left} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

export default function PopupCardCanvas({ template, open }: { template: CardTemplate; open: boolean }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0.4, 11], fov: 38 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 8]} intensity={1.3} />
      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
        <group position={[-W / 2, 0, 0]}>
          <CardModel template={template} open={open} />
        </group>
      </Float>
      <ContactShadows position={[0, -2.8, 0]} opacity={0.25} scale={14} blur={2.6} far={6} color="#7a5566" />
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, 6]} scale={[10, 4, 1]} color="#fff4f7" />
        <Lightformer intensity={1.2} position={[-6, 0, 3]} rotation-y={Math.PI / 2} scale={[8, 5, 1]} color="#f4c2d2" />
      </Environment>
    </Canvas>
  );
}
