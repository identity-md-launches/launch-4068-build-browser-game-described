// The squirrel on the window sill. It watches, flicks its tail, sits up when
// someone comes with an acorn, and eats with both hands.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch, lump, stuff } from './build';
import { clamp } from './noise';
import { grainSurface, strokeSurface } from './textures';

export interface Squirrel {
  readonly at: THREE.Vector3;
  feed(): void;
  readonly eating: boolean;
  update(dt: number, clock: number, walker: THREE.Vector3, hopeful: boolean, still: boolean): void;
}

export function acornShape(kit: Kit): () => THREE.Group {
  const nut = stuff(grainSurface(kit, 121, 4, 24), { roughness: 0.4, bump: 0.6, tint: 0xa8662c });
  const cap = stuff(strokeSurface(kit, 122, 0.7), { roughness: 0.95, bump: 3, tint: 0x5e4026 });
  const body = new THREE.SphereGeometry(0.03, 14, 10).scale(1, 1.25, 1).translate(0, 0.03, 0);
  const hat = new THREE.SphereGeometry(0.034, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.75, 1).translate(0, 0.042, 0);
  const stalk = new THREE.CylinderGeometry(0.004, 0.006, 0.02, 6).translate(0, 0.074, 0);
  return () => {
    const group = new THREE.Group();
    for (const [geometry, material] of [[body, nut], [hat, cap], [stalk, cap]] as Array<[THREE.BufferGeometry, THREE.Material]>) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      group.add(mesh);
    }
    return group;
  };
}

export function buildSquirrel(kit: Kit, scene: THREE.Scene, at: THREE.Vector3, acorn: () => THREE.Group): Squirrel {
  const fur = stuff(strokeSurface(kit, 123, 1.3), { roughness: 0.95, bump: 3, tint: 0xa85a2c });
  const belly = stuff(strokeSurface(kit, 124, 1.3), { roughness: 0.95, bump: 2, tint: 0xecd9bd });
  const dark = stuff(grainSurface(kit, 125, 5, 5), { roughness: 0.12, bump: 0.1, tint: 0x17100c });
  const group = new THREE.Group();
  group.position.copy(at);
  scene.add(group);
  const body = new THREE.Group();
  group.add(body);
  const trunk = new Batch();
  trunk.add(fur, new THREE.SphereGeometry(0.062, 18, 14).scale(0.9, 1.25, 1), 0, 0.085, 0);
  trunk.add(fur, new THREE.SphereGeometry(0.046, 16, 12).scale(0.95, 1.15, 0.95), 0, 0.142, 0.016);
  trunk.add(belly, new THREE.SphereGeometry(0.05, 16, 12).scale(0.72, 1.25, 0.6), 0, 0.1, 0.037);
  for (const side of [-1, 1]) {
    trunk.add(fur, new THREE.SphereGeometry(0.036, 12, 10).scale(0.62, 1, 1.15), side * 0.047, 0.05, 0.012);
    trunk.add(fur, new THREE.CapsuleGeometry(0.0105, 0.036, 4, 8).rotateX(Math.PI / 2), side * 0.036, 0.011, 0.05);
  }
  trunk.build(body);
  const paws = new THREE.Group();
  paws.position.set(0, 0.132, 0.04);
  const pawParts = new Batch();
  for (const side of [-1, 1]) pawParts.add(fur, new THREE.CapsuleGeometry(0.0088, 0.036, 4, 8), side * 0.022, -0.004, 0.016, 1.15, side * -0.35, 0);
  pawParts.build(paws);
  body.add(paws);
  const nut = acorn();
  nut.position.set(0, -0.022, 0.042);
  nut.scale.setScalar(0.72);
  nut.visible = false;
  paws.add(nut);
  const head = new THREE.Group();
  head.position.set(0, 0.198, 0.032);
  body.add(head);
  const skull = new Batch();
  skull.add(fur, new THREE.SphereGeometry(0.0385, 18, 14).scale(0.95, 0.92, 1.12));
  skull.add(fur, new THREE.SphereGeometry(0.021, 12, 10).scale(1, 0.85, 1.2), 0, -0.01, 0.034);
  skull.add(belly, new THREE.SphereGeometry(0.018, 12, 10).scale(1.15, 0.7, 1), 0, -0.02, 0.032);
  skull.add(dark, new THREE.SphereGeometry(0.0052, 8, 6), 0, -0.004, 0.06);
  for (const side of [-1, 1]) {
    skull.add(dark, new THREE.SphereGeometry(0.0082, 12, 10), side * 0.0285, 0.008, 0.021);
    skull.add(fur, new THREE.ConeGeometry(0.0125, 0.037, 8).scale(1, 1, 0.55), side * 0.0215, 0.043, -0.006, -0.1, 0, side * -0.24);
  }
  skull.build(head);
  // The tail: a rising curl of tufts.
  const tail: THREE.Group[] = [];
  let hang: THREE.Object3D = body;
  for (let i = 0; i < 9; i += 1) {
    const joint = new THREE.Group();
    joint.position.set(0, i === 0 ? 0.04 : 0.032, i === 0 ? -0.05 : 0);
    const f = i / 8;
    const tuft = new THREE.Mesh(lump(0.026 + Math.sin(Math.min(1, f * 0.85 + 0.12) * Math.PI) * 0.032, 2, 0.28, i * 2.2).scale(0.95, 1.15, 0.8), fur);
    tuft.position.y = 0.018;
    tuft.castShadow = true;
    joint.add(tuft);
    hang.add(joint);
    hang = joint;
    tail.push(joint);
  }

  let eat = 0;
  let hop = 9;
  let sit = 0;
  let facing = 0;
  let glance = 0;
  let nextGlance = 1;
  return {
    at: at.clone().add(new THREE.Vector3(0, 0.14, 0)),
    feed() { eat = 7; hop = 0; },
    get eating() { return eat > 0; },
    update(dt, clock, walker, hopeful, still) {
      eat = Math.max(0, eat - dt);
      hop += dt;
      nextGlance -= dt;
      if (nextGlance < 0) { nextGlance = 1.2 + Math.random() * 2.6; glance = (Math.random() - 0.5) * 1.5; }
      const away = Math.hypot(walker.x - at.x, walker.z - at.z);
      const alert = away < 4.5;
      const want = alert ? clamp(Math.atan2(walker.x - at.x, walker.z - at.z), -1.3, 1.3) : -0.5;
      facing += (want * 0.75 - facing) * Math.min(1, dt * 3);
      group.rotation.y = facing;
      sit += ((hopeful && away < 3.2 && eat <= 0 ? 1 : 0) - sit) * Math.min(1, dt * 5);
      const jump = hop < 0.9 ? Math.abs(Math.sin((hop / 0.9) * Math.PI * 2)) * 0.075 * (1 - hop / 1.4) : 0;
      group.position.y = at.y + (still ? jump * 0.3 : jump);
      body.rotation.x = 0.2 - sit * 0.26 - (eat > 0 ? 0.08 : 0);
      body.scale.y = 1 + sit * 0.09 + Math.sin(clock * 5) * 0.007;
      const nibble = eat > 0 ? Math.sin(clock * 24) : 0;
      head.rotation.set(-0.14 - sit * 0.12 + nibble * 0.035 + (eat > 0 ? 0.26 : 0), alert && eat <= 0 ? glance * 0.2 : glance, Math.sin(clock * 0.8) * 0.06);
      paws.rotation.x = eat > 0 ? -0.55 + nibble * 0.05 : -0.1 - sit * 0.35;
      nut.visible = eat > 0.6;
      nut.scale.setScalar(0.42 + 0.3 * Math.min(1, eat / 6));
      const flick = Math.max(0, Math.sin(clock * 0.9)) * Math.sin(clock * 7) * 0.06;
      tail.forEach((joint, i) => {
        const curl = i === 0 ? -0.7 : i < 5 ? 0.13 : -0.38;
        joint.rotation.set(curl + flick * (i / 5), 0, Math.sin(clock * 1.1 - i * 0.35) * 0.05);
      });
    },
  };
}
