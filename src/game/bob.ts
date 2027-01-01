// Bob Ross at his easel: the hair, the beard, the open collar, a palette on his
// arm. He paints, looks over when he speaks, and never hurries.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch, lump, plank, stuff } from './build';
import { PIGMENTS } from './colours';
import { clamp, makeRng } from './noise';
import { clothSurface, grainSurface, strokeSurface } from './textures';
import { mugShape } from './kettle';
import { buildTool, type ToolLook } from './tools';

export interface Bob {
  group: THREE.Group;
  /** Turn to the player and talk for a while. */
  speak(seconds: number): void;
  /** Take the mug he has been handed and drink from it for a while. */
  sip(seconds: number): void;
  readonly talking: boolean;
  update(dt: number, clock: number, lookAt: THREE.Vector3): void;
}

export function buildBob(kit: Kit, look: ToolLook, at: THREE.Vector3, easelAt: THREE.Vector3): Bob {
  const skin = stuff(grainSurface(kit, 101, 6, 6, 0.1), { roughness: 0.62, bump: 0.12, tint: 0xeab795 });
  const denim = stuff(clothSurface(kit, [0.2, 0.27, 0.4], 0, 102), { roughness: 0.95, bump: 1.4 });
  const shirt = stuff(clothSurface(kit, [0.62, 0.72, 0.84], 1, 103), { roughness: 0.92, bump: 1.2 });
  const curl = stuff(strokeSurface(kit, 104, 0.4), { roughness: 0.95, bump: 4, tint: 0x7a4a2a });
  const beardLook = stuff(strokeSurface(kit, 105, 1.4), { roughness: 0.95, bump: 3, tint: 0x8a5a38 });
  const boot = stuff(grainSurface(kit, 106, 9, 9), { roughness: 0.6, bump: 1, tint: 0x3e2a1c });
  const buckle = look.metal;
  const eyeWhite = stuff(grainSurface(kit, 107, 3, 3), { roughness: 0.25, tint: 0xffffff });
  const iris = stuff(grainSurface(kit, 108, 6, 6), { roughness: 0.15, tint: 0x3c5a78 });
  const lip = stuff(grainSurface(kit, 109, 9, 9), { roughness: 0.6, tint: 0xa8604e });
  const rand = makeRng(66);

  const group = new THREE.Group();
  group.position.copy(at);
  const home = Math.atan2(easelAt.x - at.x, easelAt.z - at.z);
  group.rotation.y = home;

  const legs = new Batch();
  for (const side of [-1, 1]) {
    legs.add(denim, new THREE.CylinderGeometry(0.098, 0.078, 0.82, 14), side * 0.1, 0.5, 0, side * 0.02, 0, side * 0.035);
    legs.add(boot, new THREE.CapsuleGeometry(0.056, 0.15, 6, 12).rotateX(Math.PI / 2).scale(1, 0.95, 1), side * 0.115, 0.055, 0.045);
  }
  legs.add(denim, new THREE.SphereGeometry(0.17, 18, 12).scale(1.12, 0.72, 0.84), 0, 0.93, 0);
  legs.build(group);

  const body = new THREE.Group();
  body.position.y = 0.95;
  group.add(body);
  const torso = new Batch();
  torso.add(shirt, new THREE.LatheGeometry([[0.001, 0], [0.155, 0.005], [0.17, 0.06], [0.172, 0.2], [0.19, 0.36], [0.186, 0.45], [0.13, 0.52], [0.066, 0.55]].map(([x, y]) => new THREE.Vector2(x, y)), 26).scale(1.1, 1, 0.74));
  torso.add(boot, new THREE.TorusGeometry(0.166, 0.018, 8, 28).rotateX(Math.PI / 2).scale(1.1, 1.2, 0.74), 0, 0.02, 0);
  torso.add(buckle, plank(0.05, 0.036, 0.012, 2), 0, 0.02, 0.14);
  for (const side of [-1, 1]) torso.add(shirt, plank(0.045, 0.1, 0.01, 3), side * 0.05, 0.515, 0.088, -0.5, side * 0.35, side * 0.55);
  for (let i = 0; i < 4; i += 1) torso.add(eyeWhite, new THREE.CylinderGeometry(0.008, 0.008, 0.006, 8).rotateX(Math.PI / 2), 0, 0.13 + i * 0.095, 0.128 + i * 0.004);
  torso.add(skin, new THREE.CylinderGeometry(0.052, 0.062, 0.12, 14), 0, 0.57, 0.004);
  torso.add(skin, new THREE.SphereGeometry(0.05, 12, 8).scale(0.72, 1.15, 0.3), 0, 0.515, 0.079, -0.45, 0, 0);
  torso.build(body);

  // ---- head ------------------------------------------------------------------
  const head = new THREE.Group();
  head.position.set(0, 0.615, 0.008);
  body.add(head);
  const face = new Batch();
  face.add(skin, new THREE.SphereGeometry(0.105, 28, 22).scale(0.9, 1.18, 0.98), 0, 0.11, 0);
  face.add(skin, new THREE.SphereGeometry(0.018, 12, 10).scale(0.95, 0.85, 1.05), 0, 0.093, 0.112);
  face.add(skin, new THREE.CapsuleGeometry(0.011, 0.036, 4, 8), 0, 0.117, 0.101, -0.24, 0, 0);
  for (const side of [-1, 1]) {
    face.add(skin, new THREE.SphereGeometry(0.024, 10, 8).scale(0.45, 1, 0.7), side * 0.096, 0.105, 0.0);
    face.add(skin, new THREE.SphereGeometry(0.03, 12, 10).scale(1, 0.7, 0.5), side * 0.045, 0.082, 0.079);
    face.add(eyeWhite, new THREE.SphereGeometry(0.0155, 14, 10).scale(1.1, 0.8, 0.7), side * 0.036, 0.128, 0.0855);
    face.add(iris, new THREE.SphereGeometry(0.0075, 10, 8).scale(1, 1, 0.55), side * 0.0355, 0.1275, 0.0955);
    face.add(beardLook, new THREE.CapsuleGeometry(0.0062, 0.03, 4, 8).rotateZ(Math.PI / 2), side * 0.037, 0.154, 0.0925, 0, side * 0.36, side * -0.14);
    // Moustache, parted in the middle.
    face.add(beardLook, new THREE.CapsuleGeometry(0.0125, 0.034, 5, 10).rotateZ(Math.PI / 2), side * 0.023, 0.07, 0.1, 0, side * 0.4, side * -0.3);
  }
  face.add(lip, new THREE.TorusGeometry(0.026, 0.0045, 6, 16, Math.PI * 0.8).rotateZ(Math.PI * 1.1), 0, 0.071, 0.099, -0.15, 0, 0);
  face.build(head);
  const lids = [-1, 1].map((side) => {
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.018, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.12, 0.95, 0.85), skin);
    lid.position.set(side * 0.036, 0.129, 0.0845);
    head.add(lid);
    return lid;
  });
  const jaw = new THREE.Group();
  jaw.position.set(0, 0.06, 0.02);
  head.add(jaw);
  const beard = new Batch();
  for (let i = 0; i < 150; i += 1) {
    const a = ((i / 149) * 2 - 1) * 1.72;
    const low = rand();
    const r = 0.094 - low * 0.018;
    const y = 0.03 - low * 0.094 + Math.abs(a) * 0.036;
    if (Math.abs(a) < 0.4 && y > -0.008) continue;
    beard.add(beardLook, lump(0.0175 + rand() * 0.008, 1, 0.3, i), Math.sin(a) * r, y, Math.cos(a) * r - 0.02);
  }
  beard.build(jaw);
  // The perm: a great soft round of curls.
  const hair = new Batch();
  for (let i = 0; i < 230; i += 1) {
    const f = (i + 0.5) / 230;
    const lat = Math.acos(1 - 1.62 * f);
    const lon = i * 2.39996;
    const nx = Math.sin(lat) * Math.cos(lon);
    const ny = Math.cos(lat);
    const nz = Math.sin(lat) * Math.sin(lon);
    // Clear of the face.
    if (nz > 0.42 && ny < 0.56) continue;
    if (nz > 0.05 && ny < -0.15) continue;
    const r = 0.142 + rand() * 0.024;
    hair.add(curl, lump(0.034 + rand() * 0.014, 1, 0.34, i * 1.3), nx * r * 1.02, 0.135 + ny * r * 1.0, nz * r * 0.96 - 0.018);
  }
  hair.build(head);

  // ---- arms --------------------------------------------------------------------
  const arm = (side: number): { shoulder: THREE.Group; elbow: THREE.Group; hand: THREE.Group } => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.215, 0.455, 0);
    const elbow = new THREE.Group();
    elbow.position.y = -0.27;
    const hand = new THREE.Group();
    hand.position.y = -0.25;
    const upper = new Batch();
    upper.add(shirt, new THREE.SphereGeometry(0.068, 14, 10), 0, 0, 0);
    upper.add(shirt, new THREE.CylinderGeometry(0.064, 0.052, 0.27, 14), 0, -0.135, 0);
    upper.build(shoulder);
    const lower = new Batch();
    lower.add(shirt, new THREE.SphereGeometry(0.053, 14, 10), 0, 0, 0);
    lower.add(shirt, new THREE.CylinderGeometry(0.052, 0.05, 0.1, 14), 0, -0.05, 0);
    lower.add(shirt, new THREE.TorusGeometry(0.046, 0.012, 8, 16).rotateX(Math.PI / 2), 0, -0.1, 0);
    lower.add(skin, new THREE.CylinderGeometry(0.036, 0.029, 0.15, 12), 0, -0.17, 0);
    lower.build(elbow);
    const palm = new Batch();
    palm.add(skin, new THREE.SphereGeometry(0.038, 14, 10).scale(0.8, 1.15, 0.95), 0, -0.02, 0);
    for (let i = 0; i < 4; i += 1) palm.add(skin, new THREE.CapsuleGeometry(0.0095, 0.04, 4, 8), -side * 0.012, -0.05, -0.024 + i * 0.016, 0, 0, side * -0.5);
    palm.build(hand);
    elbow.add(hand);
    shoulder.add(elbow);
    body.add(shoulder);
    return { shoulder, elbow, hand };
  };
  const right = arm(-1);
  const left = arm(1);
  const brush = buildTool(look, 0);
  brush.hair.color.set(0x2f6238);
  brush.group.position.set(0.0, -0.1, -0.06);
  brush.group.rotation.set(1.25, 0, 0);
  right.hand.add(brush.group);
  // His palette, on the left forearm.
  const palette = new Batch();
  const board = stuff(grainSurface(kit, 110, 4, 20), { roughness: 0.5, bump: 0.5, tint: 0xb98a58 });
  palette.add(board, new THREE.CylinderGeometry(0.21, 0.21, 0.012, 34).scale(1.25, 1, 0.8));
  PIGMENTS.forEach((pigment, i) => {
    const dab = new THREE.MeshStandardMaterial({ color: pigment.tone, roughness: 0.35, bumpMap: board.bumpMap, bumpScale: 1 });
    const a = (i / PIGMENTS.length) * Math.PI * 1.3;
    palette.add(dab, lump(0.022, 1, 0.3, i).scale(1, 0.5, 1), Math.cos(a) * 0.2, 0.012, Math.sin(a) * -0.12);
  });
  const paletteGroup = new THREE.Group();
  palette.build(paletteGroup);
  paletteGroup.position.set(0.17, 0.2, 0.26);
  paletteGroup.rotation.set(0.25, 0.3, -0.1);
  body.add(paletteGroup);

  const mug = mugShape(kit)();
  mug.position.set(0.02, -0.09, 0.03);
  mug.visible = false;
  right.hand.add(mug);

  let sip = 0;
  let talk = 0;
  let turn = 0;
  let nod = 0;
  let blink = 2;
  const local = new THREE.Vector3();
  return {
    group,
    speak(seconds) { talk = seconds; },
    sip(seconds) { sip = seconds; },
    get talking() { return talk > 0; },
    update(dt, clock, lookAt) {
      talk = Math.max(0, talk - dt);
      const close = lookAt.distanceTo(group.position) < 2.4 && lookAt.y > -1;
      const facing = talk > 0 || close;
      const want = Math.atan2(lookAt.x - group.position.x, lookAt.z - group.position.z) - home;
      const wrapped = Math.atan2(Math.sin(want), Math.cos(want));
      turn += ((facing ? clamp(wrapped, -1.75, 1.75) : 0) - turn) * Math.min(1, dt * 2.6);
      body.rotation.y = turn * 0.36;
      group.rotation.y = home + turn * 0.14;
      head.rotation.y = turn * 0.5 + (facing ? 0 : Math.sin(clock * 0.31) * 0.1);
      local.copy(lookAt).sub(group.position);
      const lift = facing ? clamp((local.y - 1.68) / Math.max(1, Math.hypot(local.x, local.z)), -0.3, 0.3) : -0.02;
      nod += ((talk > 0 ? Math.sin(clock * 2.6) * 0.045 + Math.sin(clock * 0.9) * 0.03 : 0.05) - lift - nod) * Math.min(1, dt * 5);
      head.rotation.x = nod;
      head.rotation.z = Math.sin(clock * 0.47) * 0.035 + (talk > 0 ? 0.05 : 0);
      jaw.position.y = 0.06 - (talk > 0 ? Math.max(0, Math.sin(clock * 11) * Math.sin(clock * 3.7 + 1)) * 0.009 : 0);
      body.position.y = 0.95 + Math.sin(clock * 1.35) * 0.0035;
      body.rotation.z = Math.sin(clock * 0.36) * 0.014;
      blink -= dt;
      if (blink < -0.14) blink = 2 + rand() * 4;
      const shut = blink < 0 ? 1 : 0;
      for (const lid of lids) lid.rotation.x = shut ? 0.75 : -0.36;
      // A few taps of the fan brush, then a pause to look.
      const spell = Math.sin(clock * 0.42);
      const tap = !facing && spell > -0.25 ? Math.max(0, Math.sin(clock * 5.2)) : 0;
      const drift = Math.sin(clock * 0.21) * 0.16;
      right.shoulder.rotation.set(-0.98 - tap * 0.05 + Math.cos(clock * 0.17) * 0.1 + (facing ? 0.5 : 0), 0, -0.2 + drift * 0.6);
      right.elbow.rotation.set(-0.72 + tap * 0.13 - (facing ? 0.45 : 0), 0, 0.18 + drift);
      sip = Math.max(0, sip - dt);
      mug.visible = sip > 0;
      brush.group.visible = sip <= 0;
      if (sip > 0) {
        // Up to the moustache, a pause, and down again.
        const lift = clamp(Math.sin(clock * 0.9) * 1.6 + 0.4, 0, 1);
        right.shoulder.rotation.set(-0.62 - lift * 0.5, 0, 0.12 + lift * 0.22);
        right.elbow.rotation.set(-1.25 - lift * 0.95, 0, 0.1 + lift * 0.2);
        // The mug stays level whatever the arm does.
        right.hand.rotation.x = 1.87 + lift * 1.3;
      } else right.hand.rotation.x = 0;
      left.shoulder.rotation.set(-0.28 + Math.sin(clock * 0.8) * 0.015, 0, 0.16);
      left.elbow.rotation.set(-1.32, 0, -0.34);
    },
  };
}
