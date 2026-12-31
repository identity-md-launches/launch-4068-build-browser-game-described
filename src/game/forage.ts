// Colour from the meadow. Plants outside give petals, the bowl on the grinding
// stand turns petals into paint, and three dishes keep what has been ground.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch, lump, plank, stuff } from './build';
import { DISHES } from './colours';
import { bloomShape } from './growth';
import { heightAt } from './land';
import { clamp, makeRng, smooth } from './noise';
import { grainSurface, strokeSurface, woodSurface } from './textures';

export interface Petals { name: string; tone: THREE.Color }
interface Wild { petals: Petals; plant: string; height: number; size: number }

/** What grows wild, whatever the season. */
export const WILDS: Wild[] = [
  { petals: { name: 'Bluebell paint', tone: new THREE.Color('#4a63dc') }, plant: 'bluebells', height: 0.3, size: 0.07 },
  { petals: { name: 'Rosehip paint', tone: new THREE.Color('#e04f80') }, plant: 'rosehips', height: 0.62, size: 0.085 },
  { petals: { name: 'Marigold paint', tone: new THREE.Color('#ffae1c') }, plant: 'marigolds', height: 0.4, size: 0.09 },
];

export const OWN_PETALS = 'Wildflower paint';

/** Where they grow: which plant, x, z. The first stands in a box on the porch. */
const BEDS: Array<[number, number, number]> = [
  [0, 6.75, -4.22], [1, 5.6, -13.5], [0, 11.6, -17], [1, 10.4, -31], [2, 4.6, -26], [0, 1.6, -44], [1, 8.8, -55], [2, 7.6, -67], [2, 0.6, -69],
];
const PER_BED = 13;
/** Seconds before a picked plant is in full flower again. Rain makes it quicker. */
const REGROW = 34;

export interface Bed { kind: number; at: THREE.Vector3; ready: number }

/** A small bunch, tied: what the squirrel leaves on the sill, and what the player carries. */
export function bunchShape(kit: Kit): () => { group: THREE.Group; petal: THREE.MeshStandardMaterial } {
  const stalk = stuff(strokeSurface(kit, 141, 1.4), { roughness: 0.9, bump: 0.6, tint: 0x5d8a3a });
  const surface = strokeSurface(kit, 142, 0.3);
  const head = bloomShape();
  const stem = new THREE.CylinderGeometry(0.0022, 0.003, 0.11, 5).translate(0, 0.055, 0);
  return () => {
    const group = new THREE.Group();
    const petal = stuff(surface, { roughness: 0.7, bump: 0.6, vertexColors: true });
    for (let i = 0; i < 6; i += 1) {
      const sprig = new THREE.Group();
      const bloom = new THREE.Mesh(head, petal);
      const s = 0.05 + (i % 3) * 0.008;
      bloom.scale.setScalar(s);
      bloom.position.y = 0.105 - 1.5 * s;
      bloom.castShadow = true;
      sprig.add(bloom, new THREE.Mesh(stem, stalk));
      sprig.rotation.set(0.12 + (i % 2) * 0.2, (i / 6) * 6.28, ((i % 3) - 1) * 0.28);
      group.add(sprig);
    }
    return { group, petal };
  };
}

export class Forage {
  readonly beds: Bed[];
  /** The middle of the bowl, and each dish round it. */
  readonly bowl: THREE.Vector3;
  readonly dishes: THREE.Vector3[];
  private readonly blooms: THREE.InstancedMesh;
  private readonly stalks: THREE.InstancedMesh;
  private readonly pestle: THREE.Group;
  private readonly pulp: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  private readonly paint: Array<THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>>;
  private readonly fresh = [9, 9, 9];
  private readonly matrix = new THREE.Matrix4();
  private readonly turn = new THREE.Quaternion();
  private readonly at = new THREE.Vector3();
  private readonly scale = new THREE.Vector3();
  private readonly euler = new THREE.Euler();
  private grinding = 9;
  private next = 0;

  constructor(kit: Kit, scene: THREE.Scene, stand: { x: number; z: number }) {
    this.beds = BEDS.map(([kind, x, z]) => ({ kind, at: new THREE.Vector3(x, (z > -5 ? 0.32 : heightAt(x, z)) + WILDS[kind].height * 0.7, z), ready: 1 }));
    const total = BEDS.length * PER_BED;
    const petal = stuff(strokeSurface(kit, 143, 0.3), { roughness: 0.7, bump: 0.6, vertexColors: true });
    const green = stuff(strokeSurface(kit, 144, 1.4), { roughness: 0.9, bump: 0.8, tint: 0x54803a });
    green.side = THREE.DoubleSide;
    this.blooms = new THREE.InstancedMesh(bloomShape(), petal, total);
    this.stalks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.045, 1, 5).translate(0, 0.5, 0), green, total);
    const rand = makeRng(303);
    const tone = new THREE.Color();
    BEDS.forEach(([kind], b) => {
      for (let i = 0; i < PER_BED; i += 1) this.blooms.setColorAt(b * PER_BED + i, tone.copy(WILDS[kind].petals.tone).multiplyScalar(0.95 + rand() * 0.6));
    });
    for (const mesh of [this.blooms, this.stalks]) {
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      mesh.receiveShadow = true;
      scene.add(mesh);
    }

    // Leaves at the foot of each bed, and the box on the porch.
    const still = new Batch();
    const timber = stuff(woodSurface(kit, 145, [0.56, 0.38, 0.23], 0.36), { roughness: 0.75, bump: 1.4 });
    const soil = stuff(grainSurface(kit, 146, 9, 9, 0.6), { roughness: 1, bump: 3, tint: 0x3d2a1c });
    BEDS.forEach(([kind, x, z], b) => {
      const boxed = b === 0;
      const y = boxed ? 0.32 : heightAt(x, z);
      if (boxed) {
        for (const side of [-1, 1]) still.add(timber, plank(1.12, 0.3, 0.035, 0.8), x, 0.17, z + side * 0.13);
        for (const side of [-1, 1]) still.add(timber, plank(0.035, 0.3, 0.26, 0.8), x + side * 0.55, 0.17, z);
        still.add(soil, plank(1.06, 0.05, 0.24, 1), x, 0.29, z);
      }
      for (let i = 0; i < 16; i += 1) {
        const leaf = new THREE.PlaneGeometry(0.075, WILDS[kind].height * (0.7 + rand() * 0.4), 1, 4);
        const points = leaf.getAttribute('position') as THREE.BufferAttribute;
        const tall = WILDS[kind].height * 0.5;
        for (let k = 0; k < points.count; k += 1) {
          const f = clamp(points.getY(k) / tall * 0.5 + 0.5, 0, 1);
          points.setXYZ(k, points.getX(k) * Math.sin(Math.min(1, f + 0.25) * Math.PI), points.getY(k) + tall, f * f * 0.16);
        }
        leaf.computeVertexNormals();
        const reach = Math.sqrt(rand());
        const a = rand() * 6.28;
        still.add(green, leaf, x + Math.cos(a) * reach * (boxed ? 0.46 : 0.42), y, z + Math.sin(a) * reach * (boxed ? 0.08 : 0.42), 0, a + 1.57, 0);
      }
    });

    // ---- the grinding stand ------------------------------------------------
    const top = 0.76;
    still.add(timber, new THREE.CylinderGeometry(0.29, 0.29, 0.04, 30), stand.x, top - 0.02, stand.z);
    for (let i = 0; i < 3; i += 1) {
      const a = (i / 3) * 6.28 + 0.4;
      still.add(timber, new THREE.CylinderGeometry(0.02, 0.026, top, 8), stand.x + Math.cos(a) * 0.19, top / 2 - 0.02, stand.z + Math.sin(a) * 0.19, Math.sin(a) * 0.13, 0, Math.cos(a) * -0.13);
    }
    const stone = stuff(grainSurface(kit, 147, 7, 7, 0.5), { roughness: 0.75, bump: 1.6, tint: 0xb9b4aa });
    stone.side = THREE.DoubleSide;
    const bowlAt = new THREE.Vector3(stand.x + 0.05, top, stand.z - 0.08);
    still.add(stone, new THREE.LatheGeometry([[0.001, 0], [0.06, 0.002], [0.062, 0.018], [0.1, 0.05], [0.12, 0.1], [0.11, 0.1], [0.09, 0.055], [0.05, 0.03], [0.001, 0.026]].map(([x, y]) => new THREE.Vector2(x, y)), 28), bowlAt.x, bowlAt.y, bowlAt.z);
    this.bowl = bowlAt.clone().add(new THREE.Vector3(0, 0.08, 0));
    const wet = strokeSurface(kit, 148, 0.8);
    const pool = (tint: number, r: number): THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> => {
      const mesh = new THREE.Mesh(lump(r, 3, 0.22, r * 90).scale(1, 0.24, 1), new THREE.MeshStandardMaterial({ color: tint, roughness: 0.3, bumpMap: wet.bump, bumpScale: 1.6 }));
      mesh.receiveShadow = true;
      scene.add(mesh);
      return mesh;
    };
    this.pulp = pool(0xcfc4ae, 0.075);
    this.pulp.position.set(bowlAt.x, bowlAt.y + 0.045, bowlAt.z);
    this.pestle = new THREE.Group();
    const rod = new THREE.Mesh(new THREE.LatheGeometry([[0.001, 0], [0.02, 0.006], [0.022, 0.03], [0.011, 0.06], [0.012, 0.16], [0.017, 0.175], [0.001, 0.185]].map(([x, y]) => new THREE.Vector2(x, y)), 14), stone);
    rod.castShadow = true;
    this.pestle.add(rod);
    this.pestle.position.set(bowlAt.x, bowlAt.y + 0.045, bowlAt.z);
    scene.add(this.pestle);
    // The dishes stand along the side of the stand nearest the easel.
    this.dishes = [];
    this.paint = [];
    const clay = stuff(grainSurface(kit, 149, 6, 6), { roughness: 0.6, bump: 0.8, tint: 0xb9724c });
    for (let i = 0; i < 3; i += 1) {
      const a = 2.0 + i * 0.62;
      const x = stand.x + Math.cos(a) * 0.205;
      const z = stand.z + Math.sin(a) * 0.205;
      still.add(clay, new THREE.LatheGeometry([[0.001, 0], [0.034, 0.002], [0.05, 0.022], [0.045, 0.022], [0.03, 0.009], [0.001, 0.008]].map(([px, py]) => new THREE.Vector2(px, py)), 20), x, top, z);
      const paint = pool(0xffffff, 0.04);
      paint.position.set(x, top + 0.016, z);
      paint.visible = false;
      this.paint.push(paint);
      this.dishes.push(new THREE.Vector3(x, top + 0.03, z));
    }
    still.build(scene);
  }

  clear(): void {
    for (const bed of this.beds) bed.ready = 1;
    DISHES.forEach((dish, i) => { dish.name = ''; this.paint[i].visible = false; });
    this.pulp.visible = false;
    this.next = 0;
    this.grinding = 9;
  }

  full(dish: number): boolean { return DISHES[dish].name !== ''; }

  get made(): number { return DISHES.filter((dish) => dish.name !== '').length; }

  /** Take petals from a bed. It keeps its leaves and flowers again. */
  pick(index: number): Petals {
    this.beds[index].ready = 0;
    return WILDS[this.beds[index].kind].petals;
  }

  /** Grind a bunch into paint. Returns the dish it was scraped into. */
  grind(petals: Petals): number {
    this.grinding = 0;
    this.pulp.visible = true;
    this.pulp.material.color.copy(petals.tone);
    let dish = DISHES.findIndex((d) => d.name === petals.name);
    if (dish < 0) dish = DISHES.findIndex((d) => d.name === '');
    if (dish < 0) { dish = this.next; this.next = (this.next + 1) % DISHES.length; }
    DISHES[dish].name = petals.name;
    DISHES[dish].tone.copy(petals.tone);
    this.paint[dish].visible = true;
    this.paint[dish].material.color.copy(petals.tone);
    this.fresh[dish] = 0;
    return dish;
  }

  update(dt: number, clock: number, rain: number, still: boolean): void {
    this.grinding += dt;
    const work = this.grinding < 1.5 ? Math.sin(Math.min(1, this.grinding / 1.5) * Math.PI) : 0;
    const a = this.grinding * 13;
    this.pestle.rotation.set(0.32 + Math.sin(a) * 0.3 * work, 0, -0.5 + Math.cos(a) * 0.3 * work);
    this.paint.forEach((paint, i) => {
      this.fresh[i] += dt;
      const t = clamp(this.fresh[i] / 0.7, 0, 1);
      paint.scale.setScalar(t < 1 ? 0.3 + t + Math.sin(t * Math.PI) * 0.35 - t * 0.3 : 1);
    });
    const rand = makeRng(88);
    this.beds.forEach((bed, b) => {
      bed.ready = Math.min(1, bed.ready + (dt / REGROW) * (1 + rain * 3));
      const wild = WILDS[bed.kind];
      const [, x, z] = BEDS[b];
      const boxed = b === 0;
      const y = boxed ? 0.32 : heightAt(x, z);
      const up = 0.25 + 0.75 * smooth(0, 1, bed.ready);
      for (let i = 0; i < PER_BED; i += 1) {
        const r = Math.sqrt(rand());
        const angle = rand() * 6.28;
        const tall = wild.height * (0.8 + rand() * 0.5);
        const lean = (rand() - 0.5) * 0.4 + Math.sin(clock * 1.4 + x + i) * (still ? 0.01 : 0.05);
        const px = x + Math.cos(angle) * r * (boxed ? 0.48 : 0.45);
        const pz = z + Math.sin(angle) * r * (boxed ? 0.08 : 0.45);
        const s = wild.size * (0.8 + rand() * 0.45) * clamp(bed.ready * 1.6 - i * 0.045, 0.12, 1);
        this.euler.set(lean * 0.6, (rand() - 0.5) * 1.4, lean);
        this.turn.setFromEuler(this.euler);
        const grown = tall * up;
        this.matrix.compose(this.at.set(px, y, pz), this.turn, this.scale.set(0.16, grown, 0.16));
        this.stalks.setMatrixAt(b * PER_BED + i, this.matrix);
        // The flower sits where its stalk ends.
        this.at.set(0, grown - 1.5 * s, 0).applyQuaternion(this.turn);
        this.at.x += px; this.at.y += y; this.at.z += pz;
        this.matrix.compose(this.at, this.turn, this.scale.setScalar(s));
        this.blooms.setMatrixAt(b * PER_BED + i, this.matrix);
      }
    });
    this.blooms.instanceMatrix.needsUpdate = true;
    this.stalks.instanceMatrix.needsUpdate = true;
  }
}
