// Helpers for making solid things: timber and stone with textures laid in
// metres, and a batch that joins still pieces of one material into one draw.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Surface } from './textures';

export class Batch {
  private readonly groups = new Map<THREE.Material, THREE.BufferGeometry[]>();
  private readonly quiet = new Set<THREE.Material>();

  add(material: THREE.Material, geometry: THREE.BufferGeometry, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0): void {
    const loose = geometry.index ? geometry.toNonIndexed() : geometry;
    const matrix = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ'));
    matrix.setPosition(x, y, z);
    loose.applyMatrix4(matrix);
    const list = this.groups.get(material);
    if (list) list.push(loose); else this.groups.set(material, [loose]);
  }

  /** Pieces of this material throw no shadow. */
  noShadow(material: THREE.Material): void { this.quiet.add(material); }

  build(into: THREE.Object3D): void {
    this.groups.forEach((list, material) => {
      const joined = mergeGeometries(list, false);
      const mesh = new THREE.Mesh(joined, material);
      mesh.castShadow = !this.quiet.has(material);
      mesh.receiveShadow = true;
      into.add(mesh);
    });
    this.groups.clear();
  }
}

/** A box whose texture runs along its longest side on every face, `scale` repeats to the metre. */
export function plank(w: number, h: number, d: number, scale: number, shift = Math.random()): THREE.BufferGeometry {
  const geometry = new THREE.BoxGeometry(w, h, d);
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
  const spans: Array<[number, number]> = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let face = 0; face < 6; face += 1) {
    const [a, b] = spans[face];
    for (let k = 0; k < 4; k += 1) {
      const i = face * 4 + k;
      const u = uv.getX(i) * a * scale;
      const v = uv.getY(i) * b * scale;
      if (a >= b) uv.setXY(i, u + shift, v + shift * 3.7); else uv.setXY(i, v + shift, u + shift * 3.7);
    }
  }
  return geometry;
}

/** A round log lying along x, bark running its length. */
export function log(length: number, radius: number, scale: number, sides = 10): THREE.BufferGeometry {
  const geometry = new THREE.CylinderGeometry(radius, radius, length, sides, 1);
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
  const shift = Math.random();
  const wall = (sides + 1) * 2;
  for (let i = 0; i < uv.count; i += 1) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    if (i < wall) uv.setXY(i, v * length * scale + shift, u + shift); else uv.setXY(i, u * 0.12 + shift, v * 0.12);
  }
  geometry.rotateZ(Math.PI / 2);
  geometry.rotateX(Math.random() * 6);
  return geometry;
}

export function stuff(surface: Surface, options: { roughness: number; bump?: number; metalness?: number; tint?: THREE.ColorRepresentation; vertexColors?: boolean }): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    map: surface.map,
    bumpMap: surface.bump,
    bumpScale: options.bump ?? 1,
    roughness: options.roughness,
    metalness: options.metalness ?? 0,
    color: options.tint ?? 0xffffff,
    vertexColors: options.vertexColors ?? false,
  });
}

/** The wind over the meadow: x is the time it has blown, y how hard. */
export const wind = { value: new THREE.Vector2(0, 1) };

/** Lets the wind bend instanced plants: the higher a point stands on its plant, the further it leans. */
export function swaying(material: THREE.MeshStandardMaterial, reach: number): THREE.MeshStandardMaterial {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWind = wind;
    shader.vertexShader = `uniform vec2 uWind;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec3 rooted = instanceMatrix[3].xyz;
      float gust = 0.6 + 0.4 * sin(uWind.x * 0.31 + rooted.x * 0.045 + rooted.z * 0.03);
      float lean = position.y * position.y * uWind.y * gust * ${reach.toFixed(3)};
      transformed.x += lean * (0.35 + sin(uWind.x * 1.5 + rooted.x * 0.42 + rooted.z * 0.27));
      transformed.z += lean * 0.6 * sin(uWind.x * 1.1 + rooted.z * 0.5);`);
  };
  // Two reaches are two programs: without a key of its own the first one made would serve both.
  material.customProgramCacheKey = () => `swaying ${reach}`;
  return material;
}

/** Push the points of a ball about so it is a lump of leaves, hair or stone rather than a ball. */
export function lump(radius: number, detail: number, rough: number, seed: number): THREE.BufferGeometry {
  const ball = new THREE.IcosahedronGeometry(radius, detail);
  ball.deleteAttribute('normal');
  ball.deleteAttribute('uv');
  const geometry = mergeVertices(ball);
  const at = geometry.getAttribute('position') as THREE.BufferAttribute;
  const p = new THREE.Vector3();
  for (let i = 0; i < at.count; i += 1) {
    p.fromBufferAttribute(at, i);
    const n = p.clone().normalize();
    const wave = Math.sin(n.x * 5.1 + seed) * Math.sin(n.y * 6.3 + seed * 1.7) * Math.sin(n.z * 5.7 + seed * 2.3) + 0.5 * Math.sin(n.x * 11.7 + seed * 3.1) * Math.sin(n.y * 10.3 - seed) * Math.sin(n.z * 12.1);
    p.addScaledVector(n, wave * rough * radius);
    at.setXYZ(i, p.x, p.y, p.z);
  }
  geometry.computeVertexNormals();
  const uv = new Float32Array(at.count * 2);
  for (let i = 0; i < at.count; i += 1) {
    uv[i * 2] = (at.getX(i) + at.getZ(i) * 0.7) / radius * 0.5;
    uv[i * 2 + 1] = (at.getY(i) + at.getZ(i) * 0.3) / radius * 0.5;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geometry;
}
