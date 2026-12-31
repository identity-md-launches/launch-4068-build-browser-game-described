// The two kinds of tree, as shapes one metre tall, and the materials they share.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { lump, stuff } from './build';
import { makeRng } from './noise';
import { strokeSurface, woodSurface } from './textures';

export interface TreeKit {
  evergreen: THREE.BufferGeometry;
  leafy: THREE.BufferGeometry;
  trunk: THREE.BufferGeometry;
  stem: THREE.BufferGeometry;
  foliage: THREE.MeshStandardMaterial;
  bark: THREE.MeshStandardMaterial;
}

function shaded(geometry: THREE.BufferGeometry, shade: (y: number, reach: number) => number): THREE.BufferGeometry {
  const at = geometry.getAttribute('position') as THREE.BufferAttribute;
  const colours = new Float32Array(at.count * 3);
  for (let i = 0; i < at.count; i += 1) colours.fill(shade(at.getY(i), Math.hypot(at.getX(i), at.getZ(i))), i * 3, i * 3 + 3);
  geometry.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  return geometry;
}

/** Tiers of drooping boughs with ragged edges. */
function evergreenShape(): THREE.BufferGeometry {
  const rand = makeRng(12);
  const positions: number[] = [];
  const uvs: number[] = [];
  const colours: number[] = [];
  const tiers = 11;
  const points = 13;
  for (let t = 0; t < tiers; t += 1) {
    const f = t / (tiers - 1);
    const tip = 1 - f * 0.68;
    const drop = 0.13 + f * 0.1;
    const reach = 0.045 + Math.pow(f, 0.85) * 0.185;
    const turn = rand() * 6;
    const edge: Array<[number, number, number, number]> = [];
    for (let i = 0; i < points * 2; i += 1) {
      const a = turn + (i / (points * 2)) * Math.PI * 2;
      const out = i % 2 === 0 ? reach * (0.88 + rand() * 0.28) : reach * 0.56;
      edge.push([Math.cos(a) * out, tip - drop * (i % 2 === 0 ? 1 : 0.8) + (rand() - 0.5) * 0.014, Math.sin(a) * out, i % 2 === 0 ? 1.3 : 0.72]);
    }
    for (let i = 0; i < edge.length; i += 1) {
      const p = edge[i];
      const q = edge[(i + 1) % edge.length];
      positions.push(0, tip, 0, q[0], q[1], q[2], p[0], p[1], p[2]);
      uvs.push(0.5, tip * 2, i * 0.13, q[1] * 2, i * 0.13 + 0.1, p[1] * 2);
      colours.push(0.78, 0.78, 0.78, q[3], q[3], q[3], p[3], p[3], p[3]);
      // The underside, so a tree seen from below is not hollow.
      positions.push(0, tip - drop * 0.62, 0, p[0], p[1], p[2], q[0], q[1], q[2]);
      uvs.push(0.5, tip * 2, i * 0.13, p[1] * 2, i * 0.13 + 0.1, q[1] * 2);
      colours.push(0.34, 0.34, 0.34, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function leafyShape(): THREE.BufferGeometry {
  const rand = makeRng(31);
  const parts: THREE.BufferGeometry[] = [];
  const add = (x: number, y: number, z: number, r: number, detail: number) => {
    const part = lump(r, detail, 0.24, rand() * 40);
    part.translate(x, y, z);
    parts.push(part);
  };
  add(0, 0.66, 0, 0.23, 3);
  for (let i = 0; i < 7; i += 1) {
    const a = (i / 7) * Math.PI * 2 + rand() * 0.6;
    add(Math.cos(a) * 0.19, 0.52 + rand() * 0.2, Math.sin(a) * 0.19, 0.12 + rand() * 0.04, 2);
  }
  add(0.05, 0.86, 0.02, 0.13, 2);
  add(-0.09, 0.8, -0.05, 0.12, 2);
  return shaded(mergeGeometries(parts, false), (y, reach) => 0.34 + Math.max(0, y - 0.4) * 1.15 + reach * 0.75);
}

export function treeKit(kit: Kit): TreeKit {
  const foliage = stuff(strokeSurface(kit, 5, 1.2), { roughness: 0.92, bump: 2.4, vertexColors: true });
  foliage.envMapIntensity = 0.9;
  const bark = stuff(woodSurface(kit, 8, [0.3, 0.215, 0.15], 0.8), { roughness: 0.95, bump: 2 });
  const trunk = new THREE.CylinderGeometry(0.008, 0.026, 0.9, 7).translate(0, 0.42, 0);
  const stem = mergeGeometries([
    new THREE.CylinderGeometry(0.018, 0.034, 0.62, 7).translate(0, 0.29, 0),
    new THREE.CylinderGeometry(0.008, 0.016, 0.3, 5).rotateZ(-0.75).translate(0.1, 0.5, 0),
    new THREE.CylinderGeometry(0.008, 0.016, 0.3, 5).rotateZ(0.8).translate(-0.1, 0.47, 0.02),
  ], false);
  return { evergreen: evergreenShape(), leafy: leafyShape(), trunk, stem, foliage, bark };
}
