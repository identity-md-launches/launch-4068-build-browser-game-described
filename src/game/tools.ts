// The five brushes: what each one paints, how it looks in the rack and in the
// hand, and the small movements a hand makes with it.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { stuff } from './build';
import type { Kind } from './land';
import { clamp } from './noise';
import { clothSurface, grainSurface, woodSurface } from './textures';

export interface Tool { kind: Kind; name: string; paints: string }

/** In the order they stand in the rack. */
export const TOOLS: Tool[] = [
  { kind: 'tree', name: 'Fan brush', paints: 'trees' },
  { kind: 'cloud', name: 'Round brush', paints: 'clouds' },
  { kind: 'mountain', name: 'Palette knife', paints: 'a mountain' },
  { kind: 'cabin', name: 'Liner brush', paints: 'a little cabin' },
  { kind: 'glow', name: 'Two-inch brush', paints: 'sky and wildflowers' },
];

export interface ToolModel { group: THREE.Group; hair: THREE.MeshStandardMaterial }

export interface ToolLook { wood: THREE.MeshStandardMaterial; metal: THREE.MeshStandardMaterial; bristle: ReturnType<typeof grainSurface> }

export function toolLook(kit: Kit): ToolLook {
  return {
    wood: stuff(woodSurface(kit, 91, [0.74, 0.5, 0.28], 0.16), { roughness: 0.4, bump: 0.2 }),
    metal: stuff(grainSurface(kit, 92, 6, 6), { roughness: 0.3, metalness: 0.9, bump: 0.4, tint: 0xd9dce2 }),
    bristle: grainSurface(kit, 93, 48, 3),
  };
}

/** A brush standing on its handle, tip up, its tip at height `length`. */
export function buildTool(look: ToolLook, index: number): ToolModel {
  const group = new THREE.Group();
  const hair = stuff(look.bristle, { roughness: 0.8, bump: 2, tint: 0xbfa678 });
  const kind = TOOLS[index].kind;
  const piece = (geometry: THREE.BufferGeometry, material: THREE.Material, y: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = y;
    mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  };
  const round = (points: Array<[number, number]>): THREE.LatheGeometry => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), 12);
  if (kind === 'mountain') {
    piece(round([[0.001, 0], [0.013, 0.01], [0.015, 0.09], [0.009, 0.16], [0.005, 0.17]]), look.wood, 0);
    piece(new THREE.CylinderGeometry(0.0035, 0.0035, 0.07, 6), look.metal, 0.2);
    const blade = new THREE.Shape();
    blade.moveTo(-0.02, 0);
    blade.lineTo(0.02, 0);
    blade.lineTo(0.024, 0.045);
    blade.quadraticCurveTo(0.018, 0.09, 0, 0.115);
    blade.quadraticCurveTo(-0.018, 0.09, -0.024, 0.045);
    piece(new THREE.ExtrudeGeometry(blade, { depth: 0.002, bevelEnabled: false }), look.metal, 0.225);
    const edge = new THREE.Shape();
    edge.moveTo(0.023, 0);
    edge.quadraticCurveTo(0.018, 0.045, 0, 0.07);
    edge.quadraticCurveTo(-0.018, 0.045, -0.023, 0);
    piece(new THREE.ExtrudeGeometry(edge, { depth: 0.005, bevelEnabled: false }).translate(0, 0, -0.0015), hair, 0.271);
    return { group, hair };
  }
  const slim = kind === 'cabin';
  const wide = kind === 'glow';
  piece(round(slim ? [[0.001, 0], [0.004, 0.02], [0.006, 0.12], [0.004, 0.24]] : [[0.001, 0], [0.007, 0.02], [0.011, 0.1], [0.006, 0.2], [0.008, 0.24]]), look.wood, 0);
  if (kind === 'tree') {
    piece(new THREE.CylinderGeometry(0.011, 0.007, 0.04, 10).scale(1, 1, 0.6), look.metal, 0.26);
    const fan = new THREE.CircleGeometry(0.062, 18, Math.PI * 0.16, Math.PI * 0.68);
    const back = fan.clone().rotateY(Math.PI);
    piece(fan, hair, 0.277);
    piece(back, hair, 0.277);
    piece(new THREE.SphereGeometry(0.013, 10, 8).scale(1.3, 1.6, 0.5), hair, 0.288);
  } else if (kind === 'cloud') {
    piece(new THREE.CylinderGeometry(0.018, 0.009, 0.045, 12), look.metal, 0.262);
    piece(round([[0.017, 0], [0.024, 0.03], [0.022, 0.055], [0.001, 0.066]]), hair, 0.284);
  } else if (wide) {
    piece(new THREE.BoxGeometry(0.075, 0.035, 0.016), look.metal, 0.255);
    piece(new THREE.BoxGeometry(0.078, 0.062, 0.017), hair, 0.302);
  } else {
    piece(new THREE.CylinderGeometry(0.005, 0.004, 0.035, 8), look.metal, 0.255);
    piece(new THREE.ConeGeometry(0.005, 0.06, 8), hair, 0.3);
  }
  return { group, hair };
}

const LENGTH = 0.335;

/** The player's own arm and brush, held in front of the camera. */
export class Hand {
  readonly root = new THREE.Group();
  private readonly brush = new THREE.Group();
  private readonly models: ToolModel[];
  private readonly drip = new THREE.Color();
  private readonly tip = new THREE.Vector3(0.2, -0.16, -0.52);
  private readonly aim = new THREE.Vector3();
  private stroke = 9;
  private swirl = 9;
  private beat = 9;
  private swap = 1;
  private index = 0;
  private walk = 0;

  constructor(kit: Kit, look: ToolLook) {
    this.models = TOOLS.map((_, i) => buildTool(look, i));
    for (const model of this.models) {
      model.group.position.y = -LENGTH; // the tip is the origin
      model.group.visible = false;
      this.brush.add(model.group);
    }
    const skin = stuff(grainSurface(kit, 95, 6, 6, 0.1), { roughness: 0.7, bump: 0.1, tint: 0xe6b391 });
    const sleeve = stuff(clothSurface(kit, [0.6, 0.27, 0.2], 0.6, 96), { roughness: 0.95, bump: 0.6 });
    const hand = new THREE.Group();
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 10).scale(1, 1.25, 0.78), skin);
    palm.position.set(0.012, -0.035, 0.022);
    hand.add(palm);
    for (let i = 0; i < 4; i += 1) {
      const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.0095, 0.036, 4, 8), skin);
      finger.position.set(-0.012 + i * 0.002, 0.004 - i * 0.017, 0.004);
      finger.rotation.set(0.35, 0, 1.25 + i * 0.06);
      hand.add(finger);
    }
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.034, 4, 8), skin);
    thumb.position.set(0.012, 0.012, 0.012);
    thumb.rotation.set(0.2, 0, 0.5);
    hand.add(thumb);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.42, 14), sleeve);
    arm.position.set(0.07, -0.26, 0.09);
    arm.rotation.set(-0.38, 0, 0.27);
    hand.add(arm);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.009, 8, 16), sleeve);
    cuff.position.set(0.031, -0.077, 0.034);
    cuff.rotation.set(1.2, 0.2, 0);
    hand.add(cuff);
    hand.position.y = -LENGTH + 0.13;
    this.brush.add(hand);
    this.brush.rotation.set(0.62, 0.18, 0.5, 'YXZ');
    this.root.add(this.brush);
    this.hold(0);
  }

  hold(index: number): void {
    if (index !== this.index) this.swap = 0;
    this.index = index;
    this.models.forEach((model, i) => { model.group.visible = i === index; });
  }

  /** Colour the bristles with what is on the brush. */
  wet(tone: THREE.Color, amount: number): void {
    this.drip.set(0xbfa678).lerp(tone, amount);
  }

  dab(): void { this.stroke = 0; }
  stir(): void { this.swirl = 0; }
  shake(): void { this.beat = 0; }

  /** `target` is where the tip should reach, in the camera's own space, or null when it only rests in view. */
  update(dt: number, clock: number, target: THREE.Vector3 | null, speed: number, narrow: number, still: boolean): void {
    this.stroke += dt;
    this.swirl += dt;
    this.beat += dt;
    this.swap = Math.min(1, this.swap + dt * 4);
    this.walk += dt * speed * 7;
    for (const model of this.models) model.hair.color.lerp(this.drip, Math.min(1, dt * 10));
    this.aim.set(0.21 * narrow, -0.17, -0.5);
    if (target) {
      // Lean most of the way out to it: near enough to read, never so far that the arm is lost.
      const reach = clamp(0.62 / Math.max(0.3, target.length()), 0, 1);
      this.aim.copy(target).multiplyScalar(reach);
      this.aim.x += 0.012;
      this.aim.y -= 0.006;
    }
    if (this.stroke < 0.24) {
      const f = Math.sin((this.stroke / 0.24) * Math.PI);
      this.aim.z -= f * 0.05;
      this.aim.y -= f * 0.016;
    }
    if (this.swirl < 0.6) {
      this.aim.x += Math.cos(this.swirl * 21) * 0.014;
      this.aim.y += Math.sin(this.swirl * 21) * 0.01;
    }
    if (this.beat < 1) this.aim.x += Math.sin(this.beat * 44) * 0.035 * (1 - this.beat);
    if (!still) {
      this.aim.x += Math.sin(this.walk * 0.5) * 0.006 * Math.min(1, speed);
      this.aim.y += Math.abs(Math.sin(this.walk * 0.5)) * -0.008 * Math.min(1, speed) + Math.sin(clock * 1.3) * 0.0016;
    }
    this.aim.y -= (1 - this.swap) * 0.2;
    this.tip.lerp(this.aim, 1 - Math.exp(-dt * 16));
    this.brush.position.copy(this.tip);
  }
}
