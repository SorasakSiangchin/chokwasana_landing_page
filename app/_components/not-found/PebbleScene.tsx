"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  CapsuleGeometry,
  Color,
  DataTexture,
  LinearFilter,
  MathUtils,
  Quaternion,
  Vector3,
  type BufferGeometry,
  type Mesh,
  type MeshBasicMaterial,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { createPebbleGeometry, type StoneColors } from "./createPebbleGeometry";

/** A white disc fading to nothing, tinted by the material that uses it. */
function createShadowTexture(size = 64) {
  const data = new Uint8Array(size * size * 4).fill(255);
  for (let i = 0; i < size * size; i++) {
    const x = ((i % size) / (size - 1)) * 2 - 1;
    const y = (Math.floor(i / size) / (size - 1)) * 2 - 1;
    data[i * 4 + 3] = Math.round(255 * Math.max(0, 1 - Math.hypot(x, y)) ** 1.6);
  }
  const texture = new DataTexture(data, size, size);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

/** A rounded "4": three capsules whose caps make the joints and stroke ends soft. */
function createFourGeometry() {
  const apex = new Vector3(0.25, 0.92, 0);
  const foot = new Vector3(0.25, -0.92, 0);
  const left = new Vector3(-0.55, -0.3, 0);
  const right = new Vector3(0.55, -0.3, 0);
  const up = new Vector3(0, 1, 0);

  const strokes = [[foot, apex], [apex, left], [left, right]].map(([from, to]) => {
    const span = to.clone().sub(from);
    const middle = from.clone().add(to).multiplyScalar(0.5);
    return new CapsuleGeometry(0.13, span.length(), 8, 20)
      .applyQuaternion(new Quaternion().setFromUnitVectors(up, span.normalize()))
      .translate(middle.x, middle.y, middle.z);
  });

  const merged = mergeGeometries(strokes);
  strokes.forEach((stroke) => stroke.dispose());
  return merged;
}

type FourProps = {
  x: number;
  phase: number;
  geometry: BufferGeometry;
  shadowTexture: DataTexture;
  colors: StoneColors;
  still: boolean;
};

function Four({ x, phase, geometry, shadowTexture, colors, still }: FourProps) {
  const mesh = useRef<Mesh>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (still || !mesh.current) return;
    elapsed.current += delta;
    const time = elapsed.current;
    // Same rhythm as the stone but quieter, and barely turning so it always reads as "4".
    mesh.current.position.y = Math.sin(time * 0.9 + phase) * 0.05;
    mesh.current.rotation.y = Math.sin(time * 0.35 + phase) * 0.12;
  });

  return (
    <group position={[x, 0, 0]}>
      <mesh ref={mesh} geometry={geometry}>
        <meshStandardMaterial color={colors.base} roughness={0.75} metalness={0} />
      </mesh>
      <mesh position={[0, -1.66, 0]}>
        <planeGeometry args={[1.4, 0.22]} />
        <meshBasicMaterial map={shadowTexture} color={colors.dark} opacity={0.25} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

type PebbleProps = { colors: StoneColors; still: boolean; shadowTexture: DataTexture };

function Pebble({ colors, still, shadowTexture }: PebbleProps) {
  const mesh = useRef<Mesh>(null);
  const shadow = useRef<Mesh>(null);
  const elapsed = useRef(0);
  const geometry = useMemo(() => createPebbleGeometry(colors), [colors]);

  useFrame(({ pointer }, delta) => {
    if (still || !mesh.current || !shadow.current) return;
    elapsed.current += delta;
    const time = elapsed.current;
    const { rotation, position } = mesh.current;

    // A slow sway rather than a full spin: edge-on the pebble no longer looks like a "0".
    rotation.y = MathUtils.damp(rotation.y, Math.sin(time * 0.35) * 0.6 + pointer.x * 0.5, 3, delta);
    rotation.x = MathUtils.damp(rotation.x, -pointer.y * 0.35, 3, delta);
    rotation.z = Math.sin(time * 0.5) * 0.06;
    position.y = Math.sin(time * 0.9) * 0.08;

    // The higher the stone floats, the smaller and fainter its shadow.
    const lift = position.y / 0.08;
    shadow.current.scale.setScalar(1 - lift * 0.08);
    (shadow.current.material as MeshBasicMaterial).opacity = 0.5 - lift * 0.1;
  });

  return (
    <>
      <mesh ref={mesh} geometry={geometry}>
        <meshStandardMaterial vertexColors roughness={0.95} metalness={0} />
      </mesh>
      <group position={[0, -1.66, 0]}>
        <mesh ref={shadow}>
          <planeGeometry args={[2.1, 0.34]} />
          <meshBasicMaterial
            map={shadowTexture}
            color={colors.dark}
            opacity={0.5}
            transparent
            depthWrite={false}
          />
        </mesh>
      </group>
    </>
  );
}

// Rendered in the browser only (`ssr: false`), so `window` is safe to read here.
export default function PebbleScene() {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [colors] = useState<StoneColors>(() => {
    const styles = getComputedStyle(document.documentElement);
    const token = (name: string) => new Color(styles.getPropertyValue(`--color-${name}`).trim());
    return { base: token("accent-soft"), warm: token("accent"), dark: token("bronze") };
  });
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [shadowTexture] = useState(() => createShadowTexture());
  const [fourGeometry] = useState(() => createFourGeometry());

  // No point drawing frames nobody can see.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (container.current) observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={container} className="size-full">
      <Canvas
        flat
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true }}
        camera={{ fov: 35, position: [0, 0, 6] }}
        frameloop={!visible ? "never" : still ? "demand" : "always"}
      >
        <hemisphereLight args={["white", colors.dark, 1.5]} />
        <directionalLight position={[-4, 3.5, 3]} intensity={2.4} />
        <directionalLight position={[4, 1, -2]} intensity={1.1} />
        <Pebble colors={colors} still={still} shadowTexture={shadowTexture} />
        {[-2.6, 2.6].map((x, i) => (
          <Four
            key={x}
            x={x}
            phase={i === 0 ? 1.6 : -1.6}
            geometry={fourGeometry}
            shadowTexture={shadowTexture}
            colors={colors}
            still={still}
          />
        ))}
      </Canvas>
    </div>
  );
}
