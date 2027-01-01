// Who else is about. Ducks keep to the water, deer come out once there are
// trees to stand among, butterflies visit flowers and anything painted with a
// petal colour, and when the light goes the fireflies take their place.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch, stuff } from './build';
import { EYE, heightAt, LAKE_Y } from './land';
import { clamp, makeRng, smooth } from './noise';
import type { Thing } from './painting';
import type { Particles } from './particles';
import type { Stander } from './shade';
import { grainSurface, strokeSurface } from './textures';

/** Trees that must stand before the deer feel at home. */
export const DEER_TREES = 6;

interface Deer { group: THREE.Group; neck: THREE.Group; legs: THREE.Group[]; x: number; z: number; toX: number; toZ: number; rest: number; turn: number; dip: number; stride: number }

function buildDeer(kit: Kit, scene: THREE.Scene): Deer[] {
  const coat = stuff(strokeSurface(kit, 161, 1.3), { roughness: 0.95, bump: 2, tint: 0xb98253 });
  const pale = stuff(strokeSurface(kit, 162, 1.3), { roughness: 0.95, bump: 2, tint: 0xf0e2cb });
  const dark = stuff(grainSurface(kit, 163, 5, 5), { roughness: 0.4, bump: 0.6, tint: 0x33241a });
  const horn = stuff(grainSurface(kit, 164, 4, 12), { roughness: 0.7, bump: 1, tint: 0xa58b68 });
  return [0, 1].map((n) => {
    const group = new THREE.Group();
    const body = new Batch();
    body.add(coat, new THREE.CapsuleGeometry(0.23, 0.62, 8, 16).rotateX(Math.PI / 2).scale(0.92, 1.05, 1), 0, 0.98, 0);
    body.add(coat, new THREE.SphereGeometry(0.25, 16, 12).scale(0.9, 1.1, 0.95), 0, 1.0, -0.3);
    body.add(pale, new THREE.SphereGeometry(0.19, 14, 10).scale(0.85, 0.7, 1.7), 0, 0.86, 0.02);
    body.add(pale, new THREE.SphereGeometry(0.075, 10, 8).scale(0.8, 1.4, 0.7), 0, 1.08, -0.56);
    body.build(group);
    const legs = [[-0.12, 0.33], [0.12, 0.33], [-0.12, -0.36], [0.12, -0.36]].map(([x, z]) => {
      const leg = new THREE.Group();
      leg.position.set(x, 0.86, z);
      const parts = new Batch();
      parts.add(coat, new THREE.CylinderGeometry(0.068, 0.036, 0.44, 10), 0, -0.2, 0);
      parts.add(coat, new THREE.CylinderGeometry(0.034, 0.026, 0.42, 8), 0, -0.6, 0);
      parts.add(dark, new THREE.CylinderGeometry(0.028, 0.036, 0.07, 8), 0, -0.83, 0.005);
      parts.build(leg);
      group.add(leg);
      return leg;
    });
    const neck = new THREE.Group();
    neck.position.set(0, 1.1, 0.42);
    const head = new Batch();
    head.add(coat, new THREE.CylinderGeometry(0.075, 0.14, 0.52, 12), 0, 0.22, 0.08, 0.36, 0, 0);
    head.add(coat, new THREE.SphereGeometry(0.1, 14, 12).scale(0.85, 0.95, 1.2), 0, 0.5, 0.2);
    head.add(coat, new THREE.CylinderGeometry(0.045, 0.075, 0.2, 12), 0, 0.46, 0.34, 1.75, 0, 0);
    head.add(dark, new THREE.SphereGeometry(0.03, 8, 6), 0, 0.445, 0.445);
    for (const side of [-1, 1]) {
      head.add(dark, new THREE.SphereGeometry(0.017, 8, 6), side * 0.075, 0.53, 0.26);
      head.add(coat, new THREE.ConeGeometry(0.045, 0.19, 8).scale(1, 1, 0.4), side * 0.13, 0.6, 0.12, 0, 0, side * -1.05);
      if (n > 0) continue;
      head.add(horn, new THREE.CylinderGeometry(0.009, 0.016, 0.34, 6), side * 0.09, 0.74, 0.1, -0.2, 0, side * -0.4);
      head.add(horn, new THREE.CylinderGeometry(0.006, 0.01, 0.17, 6), side * 0.13, 0.83, 0.17, 0.8, 0, side * -0.3);
      head.add(horn, new THREE.CylinderGeometry(0.006, 0.01, 0.2, 6), side * 0.2, 0.93, 0.05, -0.1, 0, side * -0.7);
    }
    head.build(neck);
    group.add(neck);
    const size = n === 0 ? 1.45 : 1.22;
    group.scale.setScalar(size);
    group.visible = false;
    scene.add(group);
    return { group, neck, legs, x: -34 - n * 4, z: -44 - n * 3, toX: -10, toZ: -36, rest: 0, turn: 1.2, dip: 0, stride: 0 };
  });
}

/** A pair of wings in a shallow V; drawing it narrower and wider makes it beat. */
function wingShape(): THREE.BufferGeometry {
  const at: number[] = [];
  const tones: number[] = [];
  for (const side of [-1, 1]) {
    const edge: Array<[number, number]> = [[0.12, 0.5], [0.62, 0.72], [0.95, 0.42], [0.72, 0.02], [0.78, -0.36], [0.42, -0.58], [0.06, -0.3]];
    for (let i = 0; i < edge.length - 1; i += 1) {
      const [ax, az] = edge[i];
      const [bx, bz] = edge[i + 1];
      at.push(0, 0, 0.05, side * ax, ax * 0.55, az, side * bx, bx * 0.55, bz);
      tones.push(0.5, 0.45, 0.4, 1.15, 1.1, 1, 1.15, 1.1, 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(tones, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(at.flatMap((_, i) => (i % 3 === 0 ? [at[i] * 0.4, at[i + 2] * 0.4] : [])), 2));
  geometry.computeVertexNormals();
  return geometry;
}

export interface Haunt { x: number; y: number; z: number; tone: THREE.Color; size: number }

const FLIES = 36;

export class Wildlife {
  private readonly deer: Deer[];
  private readonly ducks: Array<{ group: THREE.Group; phase: number }>;
  private readonly wings: THREE.InstancedMesh;
  private readonly matrix = new THREE.Matrix4();
  private readonly turn = new THREE.Quaternion();
  private readonly euler = new THREE.Euler();
  private readonly at = new THREE.Vector3();
  private readonly scale = new THREE.Vector3();
  private haunts: Haunt[] = [];
  private lamps: Haunt[] = [];
  private spark = 0;
  private out = false;
  private seen = 0;

  constructor(kit: Kit, scene: THREE.Scene) {
    this.deer = buildDeer(kit, scene);
    const look = stuff(strokeSurface(kit, 165, 0.6), { roughness: 0.8, bump: 0.5, vertexColors: true });
    look.side = THREE.DoubleSide;
    this.wings = new THREE.InstancedMesh(wingShape(), look, FLIES);
    this.wings.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.wings.frustumCulled = false;
    this.wings.count = 0;
    scene.add(this.wings);
    const plume = stuff(strokeSurface(kit, 166, 0.2), { roughness: 0.85, bump: 1, tint: 0x9a8468 });
    const breast = stuff(strokeSurface(kit, 167, 0.2), { roughness: 0.85, bump: 1, tint: 0xe9dfcc });
    const green = stuff(grainSurface(kit, 168, 5, 5), { roughness: 0.3, bump: 0.3, tint: 0x1f5a46 });
    const bill = stuff(grainSurface(kit, 169, 5, 5), { roughness: 0.5, bump: 0.3, tint: 0xe0a02c });
    this.ducks = Array.from({ length: 5 }, (_, i) => {
      const group = new THREE.Group();
      const parts = new Batch();
      parts.add(plume, new THREE.SphereGeometry(0.2, 16, 12).scale(0.78, 0.6, 1.35), 0, 0.07, -0.02);
      parts.add(breast, new THREE.SphereGeometry(0.15, 14, 10).scale(0.85, 0.8, 0.9), 0, 0.07, 0.16);
      parts.add(plume, new THREE.ConeGeometry(0.07, 0.2, 8).scale(1, 1, 0.5), 0, 0.15, -0.3, -1.05, 0, 0);
      parts.add(i % 2 ? plume : green, new THREE.CylinderGeometry(0.04, 0.06, 0.16, 10), 0, 0.2, 0.2, 0.15, 0, 0);
      parts.add(i % 2 ? plume : green, new THREE.SphereGeometry(0.074, 14, 10).scale(0.9, 0.92, 1.1), 0, 0.31, 0.22);
      parts.add(bill, new THREE.SphereGeometry(0.035, 10, 6).scale(0.9, 0.42, 1.7), 0, 0.29, 0.32);
      parts.build(group);
      group.scale.setScalar(i === 0 ? 1.25 : 1.1);
      scene.add(group);
      return { group, phase: i };
    });
  }

  clear(): void {
    this.out = false;
    this.seen = 0;
    this.deer.forEach((d, n) => { d.x = -34 - n * 4; d.z = -44 - n * 3; d.rest = 0; d.toX = -10 + n * 4; d.toZ = -36 - n * 3; d.group.visible = false; });
  }

  get deerOut(): boolean { return this.out; }

  /** Where the deer are, for the dark under them. */
  standing(): Stander[] { return this.out ? this.deer.map((d) => ({ x: d.x, z: d.z, tall: 1.3, wide: 3.1 })) : []; }

  /** What there is to visit. Called when something is painted or planted. */
  settle(things: Thing[], beds: Haunt[]): void {
    const low = things.filter((t) => t.kind === 'flowers' || (t.petal && (t.kind === 'tree' || t.kind === 'cabin')));
    const of = (t: Thing): Haunt => ({ x: t.place.x, y: t.place.y + (t.kind === 'flowers' ? 0.5 : t.place.size * t.grown * 0.5), z: t.place.z, tone: t.tone, size: t.kind === 'flowers' ? 1.8 : Math.max(1.4, t.place.size * 0.35) });
    // Things painted with petal colours first, so there is always a visitor there.
    this.haunts = [...low.filter((t) => t.petal), ...low.filter((t) => !t.petal)].map(of).slice(0, 14).concat(beds);
    this.lamps = things.filter((t) => t.petal).map((t) => (t.place.depth < 300 ? of(t) : { x: t.place.x * 0.5, y: LAKE_Y + 2, z: -96, tone: t.tone, size: 6 }));
  }

  /** Returns true on the frame the deer first step out. */
  update(dt: number, clock: number, day: number, rain: number, dusk: number, trees: number, walker: THREE.Vector3, particles: Particles, still: boolean): boolean {
    this.ducks.forEach((duck, i) => {
      const a = clock * 0.045 + duck.phase * 0.17;
      const x = 13 + Math.cos(a) * (10 + i * 0.5) + (i % 2) * 1.4;
      const z = -103 + Math.sin(a) * 7 - i * 0.6;
      duck.group.position.set(x, LAKE_Y + Math.sin(clock * 1.7 + i) * 0.02, z);
      duck.group.rotation.set(Math.sin(clock * 1.1 + i * 2) * 0.03, -a, Math.sin(clock * 1.7 + i) * 0.04);
    });

    // ---- deer ----
    let first = false;
    if (!this.out && trees >= DEER_TREES && day > 0.14 && rain < 0.1) { this.out = true; first = true; }
    this.deer.forEach((d, n) => {
      d.group.visible = this.out;
      if (!this.out) return;
      const dx = d.toX - d.x;
      const dz = d.toZ - d.z;
      const left = Math.hypot(dx, dz);
      const near = Math.hypot(walker.x - d.x, walker.z - d.z);
      const wary = near < 9;
      let pace = 0;
      if (left < 0.6 || d.rest > 0) {
        d.rest -= dt;
        if (left < 0.6 && d.rest <= 0) {
          if (this.seen % 2 === n % 2) d.rest = 6 + Math.random() * 9;
          this.seen += 1;
          d.toX = -19 + Math.random() * 30;
          d.toZ = -29 - Math.random() * 26;
        }
      } else if (!wary) {
        pace = Math.min(1.25, left * 0.8);
        const want = Math.atan2(dx, dz);
        d.turn += Math.atan2(Math.sin(want - d.turn), Math.cos(want - d.turn)) * Math.min(1, dt * 1.3);
        d.x += Math.sin(d.turn) * pace * dt;
        d.z += Math.cos(d.turn) * pace * dt;
      }
      d.stride += pace * dt * 3.3;
      const graze = pace < 0.1 && !wary && Math.sin(clock * 0.35 + n * 2) > -0.35 ? 1 : 0;
      d.dip += (graze - d.dip) * Math.min(1, dt * 1.6);
      d.group.position.set(d.x, heightAt(d.x, d.z), d.z);
      d.group.rotation.y = d.turn;
      d.neck.rotation.x = d.dip * 1.75 + (graze ? Math.sin(clock * 3.1 + n) * 0.04 : Math.sin(d.stride) * 0.05);
      const look = wary ? Math.atan2(walker.x - d.x, walker.z - d.z) - d.turn : Math.sin(clock * 0.3 + n) * 0.3;
      d.neck.rotation.y = clamp(Math.atan2(Math.sin(look), Math.cos(look)), -1.1, 1.1) * (1 - d.dip);
      d.legs.forEach((leg, i) => { leg.rotation.x = Math.sin(d.stride + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.42 * Math.min(1, pace); });
    });

    // ---- butterflies ----
    const about = smooth(0.08, 0.2, day) * (1 - rain) * (1 - smooth(0.76, 0.86, day));
    const flying = this.haunts.length === 0 ? 0 : Math.round(Math.min(FLIES, this.haunts.length * 3) * about);
    this.wings.count = flying;
    for (let i = 0; i < flying; i += 1) {
      const home = this.haunts[i % this.haunts.length];
      const t = clock * (0.5 + (i % 5) * 0.07) + i * 2.4;
      const x = home.x + (Math.sin(t) + Math.sin(t * 2.3 + i) * 0.4) * home.size;
      const z = home.z + (Math.cos(t * 0.8) + Math.sin(t * 1.9) * 0.4) * home.size;
      const y = home.y + 0.35 + Math.sin(t * 1.7) * 0.3 * home.size + Math.sin(clock * 9 + i) * 0.03;
      const away = Math.hypot(x - EYE.x, z - EYE.z);
      const size = 0.055 * (1 + away / 11) * (0.8 + (i % 4) * 0.12);
      this.euler.set(-0.35, t + Math.sin(t * 2) * 0.8, 0);
      this.turn.setFromEuler(this.euler);
      const beat = still ? 0.8 : 0.25 + 0.75 * Math.abs(Math.sin(clock * (11 + (i % 3)) + i));
      this.matrix.compose(this.at.set(x, y, z), this.turn, this.scale.set(size * beat, size * (1.5 - beat * 0.7), size));
      this.wings.setMatrixAt(i, this.matrix);
      this.wings.setColorAt(i, WHITE.copy(home.tone).lerp(CREAM, 0.35).multiplyScalar(1.3));
    }
    this.wings.instanceMatrix.needsUpdate = true;
    if (this.wings.instanceColor) this.wings.instanceColor.needsUpdate = true;

    // ---- fireflies ----
    this.spark -= dt;
    if (dusk > 0.35 && this.spark <= 0) {
      this.spark = 0.045 / dusk;
      const own = this.lamps.length > 0 && Math.random() < 0.78;
      const home = own ? this.lamps[Math.floor(Math.random() * this.lamps.length)] : null;
      const rand = makeRng(Math.floor(clock * 977));
      const x = home ? home.x + (rand() - 0.5) * home.size * 2.6 : (rand() - 0.5) * 34 + 2;
      const z = home ? home.z + (rand() - 0.5) * home.size * 2.6 : -9 - rand() * 50;
      const y = home ? home.y + (rand() - 0.4) * home.size * 1.5 : heightAt(x, z) + 0.4 + rand() * 1.8;
      const away = Math.hypot(x, z);
      particles.emit({ x, y, z, vx: (rand() - 0.5) * 0.7, vy: 0.12, vz: (rand() - 0.5) * 0.7, life: 2.4 + rand() * 1.6, size: 0.09 * (1 + away / 12) * (own ? 1.25 : 1), r: 2.6, g: 1.9, b: 0.55 });
    }
    return first;
  }
}

const WHITE = new THREE.Color();
const CREAM = new THREE.Color(1, 0.96, 0.85);
