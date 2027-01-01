// Everything the player has painted, standing in the valley. Each thing grows
// into place, takes the colour that was on the brush, and stays for the day.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { Batch, log, plank, stuff, swaying } from './build';
import { GLOWS, skyUniforms, type Light } from './daylight';
import { EYE, heightAt, type Kind } from './land';
import { clamp, fbm2, makeRng, smooth } from './noise';
import type { Thing } from './painting';
import type { Stander } from './shade';
import { cloudTexture, glowTexture, stoneSurface, strokeSurface, woodSurface } from './textures';
import type { TreeKit } from './trees';

/** The most of each kind the valley holds. Past this, a dab is a second coat on the nearest one. */
export const MOST: Record<Kind, number> = { tree: 230, cloud: 24, mountain: 8, cabin: 5, flowers: 44, glow: GLOWS };

const PER_PATCH = 24;

interface TreeState { thing: Thing; age: number; slot: number; turn: number; lean: number }
interface CloudState { thing: Thing; age: number; mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> }
interface MountainState { thing: Thing; age: number; mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> }
interface CabinState { thing: Thing; age: number; group: THREE.Group; wall: THREE.MeshStandardMaterial; glass: THREE.MeshStandardMaterial; smoke: THREE.Sprite[] }
interface PatchState { thing: Thing; age: number; slot: number }
interface GlowState { thing: Thing; age: number }

const settle = (t: number): number => {
  const x = clamp(t, 0, 1) - 1;
  return 1 + 2.2 * x * x * x + 1.2 * x * x;
};

/**
 * Seven petals round a dark button, on top of a stalk one and a half tall. The
 * face leans towards +z, where the cabin and the path are, and both sides of
 * a petal are lit from above, as thin petals glow when the sun is behind them.
 */
export function bloomShape(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const add = (shape: THREE.BufferGeometry, tone: [number, number, number]): void => {
    const n = shape.getAttribute('position').count;
    const tones = new Float32Array(n * 3);
    for (let i = 0; i < n; i += 1) tones.set(tone, i * 3);
    shape.setAttribute('color', new THREE.BufferAttribute(tones, 3));
    const up = new Float32Array(n * 3);
    for (let i = 0; i < n; i += 1) up.set([0, 0.86, 0.5], i * 3);
    shape.setAttribute('normal', new THREE.BufferAttribute(up, 3));
    parts.push(shape);
  };
  for (let i = 0; i < 7; i += 1) {
    for (const turn of [0, Math.PI]) {
      const petal = new THREE.CircleGeometry(0.3, 8).rotateY(turn).scale(0.56, 1, 1).translate(0, 0.36, 0).rotateX(0.3);
      add(petal.rotateZ((i / 7) * Math.PI * 2).rotateX(-0.75).translate(0, 1.5, 0.04), i % 2 ? [1, 1, 1] : [0.86, 0.86, 0.9]);
    }
  }
  add(new THREE.SphereGeometry(0.15, 8, 6).scale(1, 1, 0.6).rotateX(-0.75).translate(0, 1.53, 0.06), [0.42, 0.24, 0.07]);
  return mergeGeometries(parts, false);
}

export class Growth {
  readonly things: Thing[] = [];
  private evergreens: TreeState[] = [];
  private leafies: TreeState[] = [];
  private clouds: CloudState[] = [];
  private mountains: MountainState[] = [];
  private cabins: CabinState[] = [];
  private patches: PatchState[] = [];
  private glows: GlowState[] = [];
  private readonly evergreenMesh: THREE.InstancedMesh;
  private readonly evergreenTrunk: THREE.InstancedMesh;
  private readonly leafyMesh: THREE.InstancedMesh;
  private readonly leafyTrunk: THREE.InstancedMesh;
  private readonly flowerMesh: THREE.InstancedMesh;
  private readonly stalkMesh: THREE.InstancedMesh;
  private readonly cloudMaps: THREE.CanvasTexture[];
  private readonly smokeMap: THREE.CanvasTexture;
  private readonly rock: THREE.MeshStandardMaterial;
  private readonly timber: ReturnType<typeof woodSurface>;
  private readonly shingle: THREE.MeshStandardMaterial;
  private readonly chimney: THREE.MeshStandardMaterial;
  private readonly matrix = new THREE.Matrix4();
  private readonly spin = new THREE.Quaternion();
  private readonly euler = new THREE.Euler();
  private readonly at = new THREE.Vector3();
  private readonly scale = new THREE.Vector3();
  private readonly tone = new THREE.Color();
  private snow = 0;
  private settled = 0;
  private readonly newlyGrown: Thing[] = [];
  private taller = false;

  constructor(private readonly kit: Kit, private readonly scene: THREE.Scene, trees: TreeKit) {
    const make = (geometry: THREE.BufferGeometry, material: THREE.Material, count: number): THREE.InstancedMesh => {
      const mesh = new THREE.InstancedMesh(geometry, material, count);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.count = 0;
      scene.add(mesh);
      return mesh;
    };
    this.evergreenMesh = make(trees.evergreen, trees.foliage, MOST.tree);
    this.evergreenTrunk = make(trees.trunk, trees.bark, MOST.tree);
    this.leafyMesh = make(trees.leafy, trees.foliage, MOST.tree);
    this.leafyTrunk = make(trees.stem, trees.bark, MOST.tree);
    const petal = stuff(strokeSurface(kit, 71, 0.3), { roughness: 0.7, bump: 0.6, vertexColors: true });
    swaying(petal, 0.07);
    this.flowerMesh = make(bloomShape(), petal, MOST.flowers * PER_PATCH);
    const stalk = stuff(strokeSurface(kit, 72, 1.4), { roughness: 0.9, bump: 0.6, tint: 0x5d8a3a });
    swaying(stalk, 0.07);
    this.stalkMesh = make(new THREE.CylinderGeometry(0.035, 0.05, 1.5, 5).translate(0, 0.75, 0), stalk, MOST.flowers * PER_PATCH);
    this.stalkMesh.castShadow = false;
    this.flowerMesh.castShadow = false;
    this.cloudMaps = [3, 14, 25, 36, 47].map((seed) => cloudTexture(kit, seed));
    this.smokeMap = glowTexture(kit);
    this.rock = stuff(strokeSurface(kit, 23, 0.9), { roughness: 0.96, bump: 2.2, vertexColors: true });
    // Mountains fade into mist at the foot (their colours carry an alpha) instead of vanishing in the fog.
    this.rock.fog = false;
    this.rock.transparent = true;
    this.timber = woodSurface(kit, 55, [0.86, 0.8, 0.72], 0.6);
    this.shingle = stuff(woodSurface(kit, 56, [0.3, 0.23, 0.18], 0.9), { roughness: 0.95, bump: 3 });
    this.chimney = stuff(stoneSurface(kit, 57), { roughness: 0.95, bump: 2 });
  }

  count(kind: Kind): number { return this.things.filter((t) => t.kind === kind).length; }

  setSnow(amount: number): void { this.snow = amount; }

  clear(): void {
    this.things.length = 0;
    this.newlyGrown.length = 0;
    this.taller = false;
    this.evergreens = [];
    this.leafies = [];
    this.patches = [];
    this.glows = [];
    for (const c of this.clouds) { this.scene.remove(c.mesh); c.mesh.material.dispose(); c.mesh.geometry.dispose(); }
    for (const m of this.mountains) { this.scene.remove(m.mesh); m.mesh.geometry.dispose(); }
    for (const c of this.cabins) { this.scene.remove(c.group); c.wall.dispose(); c.glass.dispose(); }
    this.clouds = [];
    this.mountains = [];
    this.cabins = [];
    for (const mesh of [this.evergreenMesh, this.evergreenTrunk, this.leafyMesh, this.leafyTrunk, this.flowerMesh, this.stalkMesh]) mesh.count = 0;
    for (const tone of skyUniforms.uGlowTone.value) tone.set(0, 0, 0);
  }

  /** The nearest thing of this kind to a spot on the canvas, for a second coat. */
  nearest(kind: Kind, u: number, v: number, reach: number): Thing | null {
    let best: Thing | null = null;
    let least = reach;
    for (const t of this.things) {
      if (t.kind !== kind) continue;
      // Near where it stands, or near where the brush first touched for it.
      const d = Math.min(Math.hypot((t.place.u - u) * 1.5, t.place.v - v), Math.hypot((t.dab.u - u) * 1.5, t.dab.v - v));
      if (d < least) { least = d; best = t; }
    }
    return best;
  }

  /** The nearest painted wildflowers to someone standing in the meadow, or null. */
  patchBy(at: THREE.Vector3, reach: number): Thing | null {
    let best: Thing | null = null;
    let least = reach;
    for (const patch of this.patches) {
      const p = patch.thing.place;
      const d = Math.hypot(p.x - at.x, p.z - at.z) - (2.2 + p.depth * 0.03);
      if (d < least) { least = d; best = patch.thing; }
    }
    return best;
  }

  /** Petals have been picked here: the flowers duck, then stand up again. */
  pick(thing: Thing): void {
    for (const patch of this.patches) if (patch.thing === thing) { patch.age = 0.25; this.settled = -1; }
  }

  /** Whether there is room for a new tree here. */
  roomAt(x: number, z: number): boolean {
    for (const list of [this.evergreens, this.leafies]) for (const t of list) if (Math.hypot(t.thing.place.x - x, t.thing.place.z - z) < 2.2) return false;
    for (const c of this.cabins) if (Math.hypot(c.group.position.x - x, c.group.position.z - z) < 4) return false;
    return true;
  }

  /** Everything painted that stands on the ground, for the dark under it. */
  standing(): Stander[] {
    const out: Stander[] = [];
    for (const list of [this.evergreens, this.leafies]) {
      for (const t of list) {
        const tall = t.thing.place.size * t.thing.coat * t.thing.grown * clamp(t.age, 0.1, 1);
        out.push({ x: t.thing.place.x, z: t.thing.place.z, tall, wide: tall * 1.15 });
      }
    }
    for (const c of this.cabins) { const s = c.group.scale.x; out.push({ x: c.group.position.x, z: c.group.position.z, tall: s * 2.6, wide: s * 10.5 }); }
    return out;
  }

  add(thing: Thing, grown = false): void {
    this.things.push(thing);
    const age = grown ? 9 : 0;
    const rand = makeRng(thing.seed);
    if (thing.kind === 'tree') {
      const list = thing.leafy ? this.leafies : this.evergreens;
      list.push({ thing, age, slot: list.length, turn: rand() * 6.3, lean: (rand() - 0.5) * 0.06 });
    } else if (thing.kind === 'flowers') {
      this.patches.push({ thing, age, slot: this.patches.length });
    } else if (thing.kind === 'cloud') {
      const material = new THREE.MeshBasicMaterial({ map: this.cloudMaps[thing.seed % this.cloudMaps.length], transparent: true, depthWrite: false, fog: false });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.35), material);
      mesh.position.set(thing.place.x, thing.place.y, thing.place.z);
      mesh.lookAt(EYE.x, EYE.y, EYE.z);
      mesh.renderOrder = -2;
      this.scene.add(mesh);
      this.clouds.push({ thing, age, mesh });
    } else if (thing.kind === 'mountain') {
      const mesh = new THREE.Mesh(this.range(thing), this.rock);
      mesh.position.set(thing.place.x, thing.place.y, thing.place.z);
      mesh.renderOrder = -6;
      this.scene.add(mesh);
      this.mountains.push({ thing, age, mesh });
    } else if (thing.kind === 'cabin') {
      this.cabins.push(this.lodge(thing, age));
    } else {
      this.glows.push({ thing, age });
    }
    this.repaint();
  }

  /** A second coat: the colours run together and the thing grows a little. */
  recoat(thing: Thing, tone: THREE.Color): void {
    thing.tone.lerp(tone, 0.55);
    thing.coat = Math.min(1.5, thing.coat * 1.1);
    for (const m of this.mountains) if (m.thing === thing) { m.mesh.geometry.dispose(); m.mesh.geometry = this.range(thing); }
    for (const c of this.cabins) if (c.thing === thing) c.wall.color.copy(thing.tone);
    for (const list of [this.evergreens, this.leafies]) for (const t of list) if (t.thing === thing) t.age = Math.min(t.age, 0.75);
    this.repaint();
  }

  private repaint(): void {
    for (const [list, mesh] of [[this.evergreens, this.evergreenMesh], [this.leafies, this.leafyMesh]] as Array<[TreeState[], THREE.InstancedMesh]>) {
      for (const t of list) {
        this.tone.copy(t.thing.tone);
        if (this.snow > 0) this.tone.lerp(new THREE.Color(0.85, 0.9, 1), 0.28 * this.snow);
        mesh.setColorAt(t.slot, this.tone.multiplyScalar(1.5));
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
    for (const patch of this.patches) {
      const rand = makeRng(patch.thing.seed + 1);
      for (let i = 0; i < PER_PATCH; i += 1) {
        this.tone.copy(patch.thing.tone).lerp(new THREE.Color(1, 1, 1), rand() * 0.3).multiplyScalar(0.75 + rand() * 0.6);
        this.flowerMesh.setColorAt(patch.slot * PER_PATCH + i, this.tone);
      }
    }
    if (this.flowerMesh.instanceColor) this.flowerMesh.instanceColor.needsUpdate = true;
  }

  /** A mountain in the shape its seed gives it: a crooked peak, ridges, snow on the high ground. */
  private range(thing: Thing): THREE.BufferGeometry {
    const across = 64;
    const along = 30;
    const tall = thing.place.size * thing.coat;
    const half = tall * 1.3;
    const rand = makeRng(thing.seed);
    const shift = rand() * 90;
    const lean = (rand() - 0.5) * 0.3;
    const geometry = new THREE.PlaneGeometry(2, 1.1, across, along).rotateX(-Math.PI / 2);
    const at = geometry.getAttribute('position') as THREE.BufferAttribute;
    const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
    const colours = new Float32Array(at.count * 4);
    for (let i = 0; i < at.count; i += 1) {
      const x = at.getX(i);
      const z = at.getZ(i);
      const r = Math.min(1, Math.hypot(x - lean * (1 - Math.abs(x)), z * 1.75));
      const ridge = 1 - Math.abs(fbm2(x * 3.2 + shift, z * 3.2 + shift, 4) * 2 - 1);
      const shoulder = 0.5 * Math.max(0, 1 - Math.hypot(x - 0.45 * Math.sign(lean + 0.001), z * 2) * 2.1);
      let y = Math.pow(1 - r, 1.16) * (1 - 0.42 * (1 - ridge) * smooth(0, 0.3, r)) + shoulder * 0.5 * r;
      y += (fbm2(x * 9 + shift, z * 9, 3) - 0.5) * 0.09 * smooth(0.02, 0.2, r) * (1 - r);
      at.setXYZ(i, x * half, y * tall, z * half);
      uv.setXY(i, x * 3, z * 3);
    }
    geometry.computeVertexNormals();
    const normal = geometry.getAttribute('normal') as THREE.BufferAttribute;
    const snowTone = new THREE.Color(0.93, 0.95, 1).lerp(thing.tone, 0.1);
    for (let i = 0; i < at.count; i += 1) {
      const f = at.getY(i) / tall;
      const patch = fbm2(at.getX(i) * 0.05 + shift, at.getZ(i) * 0.05, 3);
      const snow = smooth(0.46, 0.64, f + (patch - 0.5) * 0.6 + this.snow * 0.25) * smooth(0.4, 0.62, normal.getY(i) + 0.12);
      this.tone.copy(thing.tone).multiplyScalar(0.62 + patch * 0.6).lerp(snowTone, snow);
      colours.set([this.tone.r, this.tone.g, this.tone.b, smooth(0.02, 0.42, f) * 0.92], i * 4);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colours, 4));
    return geometry;
  }

  /** A little log cabin, five metres long, with a lamp in the window and smoke from the chimney. */
  private lodge(thing: Thing, age: number): CabinState {
    const group = new THREE.Group();
    const wall = stuff(this.timber, { roughness: 0.85, bump: 2 });
    wall.color.copy(thing.tone);
    const glass = new THREE.MeshStandardMaterial({ color: 0x2b2520, emissive: 0xffa64a, emissiveIntensity: 0.4, roughness: 0.3, bumpMap: this.timber.bump });
    const batch = new Batch();
    for (let i = 0; i < 8; i += 1) {
      const y = 0.16 + i * 0.26;
      for (const z of [-1.5, 1.5]) batch.add(wall, log(5.3, 0.16, 0.5, 8), 0, y, z);
      for (const x of [-2.4, 2.4]) batch.add(wall, log(3.5, 0.16, 0.5, 8), x, y + 0.1, 0, 0, Math.PI / 2, 0);
    }
    for (let i = 0; i < 5; i += 1) for (const x of [-2.4, 2.4]) batch.add(wall, log(3 - i * 0.6, 0.16, 0.5, 8), x, 2.24 + i * 0.25, 0, 0, Math.PI / 2, 0);
    for (const side of [-1, 1]) batch.add(this.shingle, plank(6, 0.14, 2.4, 0.4), 0, 2.72, side * 0.98, side * 0.69, 0, 0);
    batch.add(this.chimney, plank(0.75, 2.4, 0.7, 0.5), 1.4, 2.9, -0.5);
    batch.add(this.shingle, plank(0.95, 1.75, 0.12, 0.5), 0, 0.9, 1.66);
    for (const x of [-1.45, 1.45]) batch.add(glass, plank(0.95, 0.8, 0.1, 0.5), x, 1.25, 1.65);
    batch.build(group);
    group.position.set(thing.place.x, thing.place.y - 0.12, thing.place.z);
    group.rotation.y = Math.atan2(-thing.place.x, -thing.place.z) + (makeRng(thing.seed)() - 0.5) * 0.7;
    const smoke = Array.from({ length: 7 }, () => {
      const puff = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.smokeMap, color: 0xdad6d2, transparent: true, opacity: 0.2, depthWrite: false }));
      group.add(puff);
      return puff;
    });
    this.scene.add(group);
    return { thing, age, group, wall, glass, smoke };
  }

  /** Trunks within reach of a walker push them gently aside. */
  resolve(at: THREE.Vector3, radius: number): void {
    for (const list of [this.evergreens, this.leafies]) {
      for (const t of list) {
        const near = radius + 0.05 * t.thing.place.size * t.thing.grown;
        const dx = at.x - t.thing.place.x;
        const dz = at.z - t.thing.place.z;
        const d = Math.hypot(dx, dz);
        if (d < near && d > 0.001) { at.x += (dx / d) * (near - d); at.z += (dz / d) * (near - d); }
      }
    }
    for (const c of this.cabins) {
      const reach = 3 * c.group.scale.x + radius;
      const dx = at.x - c.group.position.x;
      const dz = at.z - c.group.position.z;
      const d = Math.hypot(dx, dz);
      if (d < reach && d > 0.001) { at.x += (dx / d) * (reach - d); at.z += (dz / d) * (reach - d); }
    }
  }

  /** Planted oaks that came to their full height since this was last asked. */
  ripe(): Thing[] { return this.newlyGrown.splice(0); }

  /** True once after a planted oak has grown enough to be worth painting again. */
  changed(): boolean {
    const was = this.taller;
    this.taller = false;
    return was;
  }

  update(dt: number, clock: number, light: Light, still: boolean, rain: number): void {
    const wind = still ? 0.3 : 1;
    for (const [list, mesh, trunk] of [[this.evergreens, this.evergreenMesh, this.evergreenTrunk], [this.leafies, this.leafyMesh, this.leafyTrunk]] as Array<[TreeState[], THREE.InstancedMesh, THREE.InstancedMesh]>) {
      mesh.count = list.length;
      trunk.count = list.length;
      for (const t of list) {
        t.age += dt;
        const p = t.thing.place;
        if (t.thing.grown < 1) {
          // Rain brings a planted oak on five times as fast.
          const before = t.thing.grown;
          t.thing.grown = Math.min(1, before + dt * (1 / 95 + rain / 20));
          if (Math.floor(before * 5) !== Math.floor(t.thing.grown * 5)) this.taller = true;
          if (t.thing.grown >= 1) this.newlyGrown.push(t.thing);
        }
        const grown = Math.max(0.001, settle(t.age / 1.7)) * p.size * t.thing.coat * t.thing.grown;
        const sway = (Math.sin(clock * 0.9 + p.x * 0.12) + Math.sin(clock * 1.7 + p.z * 0.2) * 0.5) * 0.013 * wind;
        this.euler.set(sway * 0.6, t.turn, t.lean + sway);
        this.spin.setFromEuler(this.euler);
        this.matrix.compose(this.at.set(p.x, p.y - 0.12, p.z), this.spin, this.scale.setScalar(grown));
        mesh.setMatrixAt(t.slot, this.matrix);
        trunk.setMatrixAt(t.slot, this.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      trunk.instanceMatrix.needsUpdate = true;
    }
    this.flowerMesh.count = this.patches.length * PER_PATCH;
    this.stalkMesh.count = this.flowerMesh.count;
    let moved = false;
    for (const patch of this.patches) {
      if (patch.age > 3 && this.settled === this.patches.length) continue;
      moved = true;
      patch.age += dt;
      const rand = makeRng(patch.thing.seed);
      const p = patch.thing.place;
      const size = 0.2 * (1 + p.depth / 42) * patch.thing.coat;
      for (let i = 0; i < PER_PATCH; i += 1) {
        const a = rand() * Math.PI * 2;
        const r = Math.sqrt(rand()) * (2.2 + p.depth * 0.03);
        const x = p.x + Math.cos(a) * r;
        const z = p.z + Math.sin(a) * r;
        const s = Math.max(0.001, settle((patch.age - i * 0.04) / 0.9)) * size * (0.7 + rand() * 0.6);
        this.spin.setFromAxisAngle(this.at.set(0, 1, 0), Math.sin(a * 5) * 0.8);
        this.matrix.compose(this.at.set(x, heightAt(x, z) + 0.05, z), this.spin, this.scale.setScalar(s));
        this.flowerMesh.setMatrixAt(patch.slot * PER_PATCH + i, this.matrix);
        this.stalkMesh.setMatrixAt(patch.slot * PER_PATCH + i, this.matrix);
      }
    }
    if (moved) { this.flowerMesh.instanceMatrix.needsUpdate = true; this.stalkMesh.instanceMatrix.needsUpdate = true; this.settled = this.patches.length; }
    for (const c of this.clouds) {
      c.age += dt;
      const p = c.thing.place;
      const s = p.size * c.thing.coat * (0.55 + 0.45 * smooth(0, 2.4, c.age));
      c.mesh.scale.set(s, s, 1);
      c.mesh.position.x = p.x + Math.sin(clock * 0.02 + c.thing.seed) * 9 - Math.sin(c.thing.seed) * 9 * Math.max(0, 1 - c.age * 0.1);
      c.mesh.material.opacity = smooth(0, 2, c.age) * 0.96;
      this.tone.copy(c.thing.tone).lerp(new THREE.Color(1, 1, 1), 0.3);
      c.mesh.material.color.copy(light.sun).lerp(light.horizon, 0.45).multiplyScalar(0.35 + light.strength * 0.25).multiply(this.tone);
    }
    for (const m of this.mountains) {
      m.age += dt;
      const s = Math.max(0.01, 1 - Math.pow(1 - clamp(m.age / 2.6, 0, 1), 3));
      m.mesh.scale.set(0.7 + s * 0.3, s, 1);
    }
    // Distance: a little of the horizon's own light over the rock.
    this.rock.emissive.copy(light.horizon).multiplyScalar(0.2 * (0.4 + light.fill));
    for (const c of this.cabins) {
      c.age += dt;
      c.group.scale.setScalar(Math.max(0.01, settle(c.age / 1.6)) * (c.thing.place.size / 3.4) * c.thing.coat);
      c.glass.emissiveIntensity = 0.5 + light.dusk * 2.6;
      c.smoke.forEach((puff, i) => {
        const f = (clock * 0.11 + i / c.smoke.length) % 1;
        puff.position.set(1.4 + f * f * 2.6, 4.2 + f * 4.4, -0.5 + Math.sin(f * 5 + i) * 0.3);
        puff.scale.setScalar(0.7 + f * 2.5);
        puff.material.opacity = Math.sin(Math.min(1, f * 1.1) * Math.PI) * 0.34 * smooth(1, 3, c.age);
      });
    }
    this.glows.forEach((g, i) => {
      g.age += dt;
      const p = g.thing.place;
      skyUniforms.uGlowDir.value[i].set(p.x, p.y, -1).normalize();
      skyUniforms.uGlowSize.value[i] = p.size * g.thing.coat * 1.15;
      const lift = smooth(0, 2.4, g.age) * (0.45 + light.strength * 0.2);
      skyUniforms.uGlowTone.value[i].set(g.thing.tone.r, g.thing.tone.g, g.thing.tone.b).lerp(new THREE.Vector3(1, 1, 1), 0.12).multiplyScalar(lift);
    });
  }
}
