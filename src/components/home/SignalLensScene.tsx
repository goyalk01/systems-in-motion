"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

function Instrument() {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.rotation.y += delta * 0.09;
    g.rotation.x = Math.sin(t * 0.18) * 0.09;
  });

  return (
    <group ref={group} rotation={[0.18, 0, -0.12]}>
      {[
        { r: 2.55, rot: [1.22, 0.18, 0.1] as const, color: "#75F5CF", opacity: 0.5 },
        { r: 2.42, rot: [0.55, 0.9, 0.4] as const, color: "#9E9CFF", opacity: 0.34 },
        { r: 2.2, rot: [1.7, 0.2, 0.8] as const, color: "#5FB6F5", opacity: 0.26 },
      ].map((ring, index) => (
        <mesh key={index} rotation={ring.rot}>
          <torusGeometry args={[ring.r, 0.0045, 8, 220]} />
          <meshBasicMaterial
            color={ring.color}
            transparent
            opacity={ring.opacity}
          />
        </mesh>
      ))}

      <mesh>
        <icosahedronGeometry args={[0.78, 1]} />
        <meshBasicMaterial color="#75F5CF" wireframe transparent opacity={0.42} />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.55, 0]} />
        <meshBasicMaterial color="#0B3A31" transparent opacity={0.9} />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshBasicMaterial color="#EAFFF8" transparent opacity={0.9} />
      </mesh>

      {[
        [2.55, 0.5, 0.4],
        [-2.2, -0.9, 1.1],
        [0.6, 2.3, -1.2],
        [-1.4, 1.9, 0.8],
      ].map((position, index) => (
        <mesh key={index} position={position as [number, number, number]}>
          <sphereGeometry args={[0.032, 12, 12]} />
          <meshBasicMaterial
            color={index % 2 === 0 ? "#75F5CF" : "#9E9CFF"}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function SignalLensScene({
  active = true,
  onReady,
}: {
  active?: boolean;
  onReady?: () => void;
}) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.6]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={() => onReady?.()}
      style={{ position: "absolute", inset: 0 }}
    >
      <Instrument />
    </Canvas>
  );
}
