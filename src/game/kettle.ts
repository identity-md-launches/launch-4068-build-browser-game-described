// Tea, and what the player is carrying. The kettle stands on the hearth and
// only comes to the boil while the fire is good. The other hand holds the mug,
// a log, a bunch of petals or an acorn, whichever was picked up.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { log } from './build';
import { bunchShape } from './forage';
import { clamp } from './noise';
import type { Particles } from './particles';
import { barkless, glaze, iron } from './wares';

export function mugShape(kit: Kit): () => THREE.Group {
  const pot = glaze(kit);
  const tea = new THREE.MeshStandardMaterial({ color: 0x7a3f18, roughness: 0.15, bumpMap: pot.bumpMap, bumpScale: 0.2 });
  const wall = new THREE.LatheGeometry([[0.001, 0], [0.03, 0.001], [0.036, 0.012], [0.037, 0.075], [0.033, 0.075], [0.032, 0.014], [0.001, 0.01]].map(([x, y]) => new THREE.Vector2(x, y)), 24);
  const handle = new THREE.TorusGeometry(0.02, 0.005, 8, 16, Math.PI).rotateZ(-Math.PI / 2).translate(0.036, 0.04, 0);
  return () => {
    const group = new THREE.Group();
    for (const mesh of [new THREE.Mesh(wall, pot), new THREE.Mesh(handle, pot), new THREE.Mesh(new THREE.CircleGeometry(0.0325, 20).rotateX(-Math.PI / 2).translate(0, 0.063, 0), tea)]) {
      mesh.castShadow = true;
      group.add(mesh);
    }
    return group;
  };
}

export class Kettle {
  readonly at: THREE.Vector3;
  /** 0 is cold, 1 is on the boil. */
  heat = 0;
  private readonly body = new THREE.Group();
  private readonly lid: THREE.Mesh;
  private puff = 0;
  private tipped = 9;

  constructor(kit: Kit, scene: THREE.Scene, spot: THREE.Vector3) {
    this.at = spot.clone().add(new THREE.Vector3(0, 0.12, 0));
    const metal = iron(kit);
    const add = (geometry: THREE.BufferGeometry): THREE.Mesh => {
      const mesh = new THREE.Mesh(geometry, metal);
      mesh.castShadow = true;
      this.body.add(mesh);
      return mesh;
    };
    add(new THREE.LatheGeometry([[0.001, 0], [0.09, 0.004], [0.118, 0.05], [0.11, 0.105], [0.066, 0.145], [0.001, 0.15]].map(([x, y]) => new THREE.Vector2(x, y)), 28));
    add(new THREE.CylinderGeometry(0.012, 0.022, 0.12, 12).rotateZ(-0.95).translate(0.145, 0.105, 0));
    add(new THREE.TorusGeometry(0.085, 0.008, 8, 24, Math.PI).translate(0, 0.14, 0));
    this.lid = add(new THREE.LatheGeometry([[0.001, 0.03], [0.012, 0.026], [0.009, 0.014], [0.05, 0.006], [0.052, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 20).translate(0, 0.146, 0));
    this.body.position.copy(spot);
    this.body.rotation.y = -0.7;
    scene.add(this.body);
  }

  get ready(): boolean { return this.heat >= 1; }

  pour(): void { this.heat = 0.1; this.tipped = 0; }

  update(dt: number, clock: number, fire: number, particles: Particles, still: boolean): void {
    if (fire > 0.33) this.heat = Math.min(1, this.heat + (dt * fire) / 50);
    this.tipped += dt;
    const tip = this.tipped < 0.9 ? Math.sin((this.tipped / 0.9) * Math.PI) : 0;
    this.body.rotation.z = -tip * 0.5;
    this.lid.position.y = this.ready && !still ? Math.max(0, Math.sin(clock * 21) * Math.sin(clock * 5)) * 0.007 : 0;
    if (this.heat < 0.7) return;
    this.puff -= dt;
    if (this.puff > 0) return;
    this.puff = this.ready ? 0.07 : 0.3;
    const p = this.body.position;
    particles.emit({ x: p.x + 0.15, y: p.y + 0.17, z: p.z + 0.12, vx: 0.09 + Math.random() * 0.05, vy: 0.2 + Math.random() * 0.12, vz: 0.06, life: 1.5, size: 0.05, r: 0.2, g: 0.19, b: 0.18, lift: 0.08 });
  }
}

export type Carried = 'tea' | 'log' | 'petals' | 'acorn' | '';

/** The left hand's load, low in the view. */
export class Pocket {
  readonly root = new THREE.Group();
  private readonly things = new Map<Carried, THREE.Object3D>();
  private readonly petal: THREE.MeshStandardMaterial;
  private held: Carried = '';
  private rise = 0;

  constructor(kit: Kit, mug: THREE.Group, acorn: THREE.Group) {
    const bunch = bunchShape(kit)();
    this.petal = bunch.petal;
    bunch.group.scale.setScalar(1.15);
    mug.scale.setScalar(1.05);
    acorn.scale.setScalar(0.85);
    acorn.rotation.set(0.5, 0, 0.3);
    const timber = new THREE.Mesh(log(0.24, 0.032, 1, 10), barkless(kit));
    timber.rotation.set(0.2, 0.5, 0.25);
    timber.position.y = 0.05;
    for (const [name, thing] of [['tea', mug], ['log', timber], ['petals', bunch.group], ['acorn', acorn]] as Array<[Carried, THREE.Object3D]>) {
      thing.visible = false;
      this.root.add(thing);
      this.things.set(name, thing);
    }
  }

  show(what: Carried, tone: THREE.Color | null): void {
    if (tone) this.petal.color.copy(tone).multiplyScalar(1.15);
    if (what === this.held) return;
    this.held = what;
    this.rise = 0;
    this.things.forEach((thing, name) => { thing.visible = name === what; });
  }

  update(dt: number, clock: number, speed: number, narrow: boolean, still: boolean): void {
    this.rise = Math.min(1, this.rise + dt * 3.2);
    const t = 1 - Math.pow(1 - clamp(this.rise, 0, 1), 3);
    const sway = still ? 0 : Math.sin(clock * 1.2) * 0.003 + Math.sin(clock * 7) * 0.004 * speed;
    this.root.position.set(narrow ? -0.12 : -0.22, -0.46 + t * 0.2 + sway, -0.56);
  }
}

