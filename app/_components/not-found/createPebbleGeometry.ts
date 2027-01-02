import { BufferAttribute, Color, IcosahedronGeometry, MathUtils, Vector3 } from "three";
import { ImprovedNoise } from "three/addons/math/ImprovedNoise.js";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";

export type StoneColors = { base: Color; warm: Color; dark: Color };

// Soft cuts that give the stone a few broken faces: [normal, distance from centre].
const FACETS: [Vector3, number][] = [
  [new Vector3(-0.7, 0.6, 0.4).normalize(), 0.86],
  [new Vector3(0.8, 0.1, 0.6).normalize(), 0.84],
  [new Vector3(0.2, -0.5, 0.85).normalize(), 0.86],
  [new Vector3(0.6, 0.75, -0.1).normalize(), 0.92],
];

/** A deterministic river stone: shape and colour both come from 3D noise. */
export function createPebbleGeometry({ base, warm, dark }: StoneColors) {
  const source = new IcosahedronGeometry(1, 48);
  // Without normals and UVs the shared corners can be merged, for smooth shading.
  source.deleteAttribute("normal");
  source.deleteAttribute("uv");
  const geometry = mergeVertices(source);
  source.dispose();

  const perlin = new ImprovedNoise();
  const noise = (p: Vector3, frequency: number, offset = 0) =>
    perlin.noise(p.x * frequency + offset, p.y * frequency + offset, p.z * frequency + offset);

  const position = geometry.attributes.position;
  const colors = new Float32Array(position.count * 3);
  const direction = new Vector3();
  const point = new Vector3();
  const color = new Color();

  for (let i = 0; i < position.count; i++) {
    direction.fromBufferAttribute(position, i);

    // Powers below 1 flatten the sides and blunt the ends, so it is not an egg.
    point.set(
      Math.sign(direction.x) * Math.abs(direction.x) ** 0.78,
      Math.sign(direction.y) * Math.abs(direction.y) ** 0.82,
      direction.z,
    );
    for (const [normal, distance] of FACETS) {
      const excess = point.dot(normal) - distance;
      if (excess > 0) point.addScaledVector(normal, -excess * 0.85);
    }

    const lumps = noise(direction, 1.4, 3.1);
    const rough = noise(direction, 3.6, 11.7);
    const pits = noise(direction, 9, 23.3);
    const grain = noise(direction, 20, 5.9);
    point.multiplyScalar(1 + 0.13 * lumps + 0.055 * rough + 0.018 * pits + 0.006 * grain);
    // Upright, so it still reads as a "0".
    position.setXYZ(i, point.x * 0.87, point.y * 1.18, point.z * 0.68);

    // Warm patches, faint tilted strata, then mineral flecks.
    color.copy(base).lerp(warm, 0.4);
    color.lerp(warm, MathUtils.smoothstep(noise(direction, 1.9, 41.5) + rough * 0.4, -0.15, 0.45));
    const strata = Math.sin((direction.y + direction.x * 0.45 + lumps * 0.5) * 17);
    color.lerp(warm, MathUtils.smoothstep(strata, 0.55, 1) * 0.45);
    color.lerp(dark, MathUtils.smoothstep(noise(direction, 17, 57.2), 0.3, 0.55) * 0.65);
    color.lerp(base, MathUtils.smoothstep(noise(direction, 23, 71.9), 0.32, 0.6) * 0.8);
    // Hollows catch less light.
    color.lerp(dark, MathUtils.smoothstep(-(rough + pits), 0.05, 0.8) * 0.55);
    color.toArray(colors, i * 3);
  }

  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  return geometry;
}
