// The log cabin: walls, window, hearth, the player's easel and paints, Bob
// Ross's easel in the corner, and the deck outside with its steps to the meadow.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch, log, lump, plank, stuff } from './build';
import { PIGMENTS } from './colours';
import type { Light } from './daylight';
import { makeRng, smooth } from './noise';
import type { Painting } from './painting';
import { boardSurface, clothSurface, flameTexture, glowTexture, grainSurface, rugSurface, stoneSurface, strokeSurface, woodSurface } from './textures';
import { buildTool, TOOLS, type ToolLook, type ToolModel } from './tools';
import { footing } from './valley';

/** A block on the floor plan that a walker cannot enter. */
export interface Block { x0: number; x1: number; z0: number; z1: number }

export interface Studio {
  blocks: Block[];
  /** The player's canvas: a flat sheet, one unit across its own width and height. */
  sheet: THREE.Mesh;
  paints: THREE.Vector3[];
  rack: THREE.Vector3[];
  jar: THREE.Vector3;
  hearth: THREE.Vector3;
  basket: THREE.Vector3;
  woodpile: THREE.Vector3;
  hook: THREE.Vector3;
  sill: THREE.Vector3;
  bobAt: THREE.Vector3;
  /** The grinding stand, and the flat stone where the kettle keeps warm. */
  grindAt: { x: number; z: number };
  kettleAt: THREE.Vector3;
  setPuddle(tone: THREE.Color, amount: number): void;
  setWater(tone: THREE.Color): void;
  setTool(index: number): void;
  setGallery(pictures: Array<THREE.Texture | null>): void;
  /** Move the player's picture from the easel (0) to its place over the fire (1). */
  hang(amount: number): void;
  setLogs(count: number): void;
  update(dt: number, clock: number, light: Light, fire: number, walker: THREE.Vector3): { door: boolean };
  embers(): { x: number; y: number; z: number };
}

export const SHEET = { w: 1.3, h: 0.867 };
export const DECK = { x0: 5.7, x1: 9.4, z0: -4.6, z1: 3.4 };
const STEPS = { x0: 7.5, x1: 8.9, far: -6.3 };

/** The height underfoot anywhere the player can go. */
export function floorAt(x: number, z: number): number {
  if (x > -5.7 && x < DECK.x0 && z > -4.3 && z < 4.3) return 0;
  if (x >= DECK.x0 && x < DECK.x1 && z > DECK.z0 && z < DECK.z1) return 0;
  const ground = footing(x, z);
  if (x > STEPS.x0 && x < STEPS.x1 && z <= DECK.z0 && z > STEPS.far) return Math.max(ground, ((z - STEPS.far) / (DECK.z0 - STEPS.far)) * -ground + ground);
  return ground;
}

export function buildStudio(kit: Kit, scene: THREE.Scene, look: ToolLook, mine: Painting, his: Painting): Studio {
  const rand = makeRng(8);
  const batch = new Batch();
  const blocks: Block[] = [];
  const block = (x0: number, x1: number, z0: number, z1: number) => blocks.push({ x0, x1, z0, z1 });

  const logWall = stuff(woodSurface(kit, 2, [0.74, 0.545, 0.34], 0.3), { roughness: 0.78, bump: 1.4 });
  const beam = stuff(woodSurface(kit, 4, [0.5, 0.34, 0.21], 0.34), { roughness: 0.72, bump: 1.2 });
  const pale = stuff(woodSurface(kit, 5, [0.82, 0.65, 0.45], 0.26), { roughness: 0.6, bump: 0.8 });
  const floor = stuff(boardSurface(kit, 6), { roughness: 0.46, bump: 1.2 });
  const ceiling = stuff(boardSurface(kit, 7), { roughness: 0.85, bump: 2, tint: 0xfff2de });
  const shingle = stuff(woodSurface(kit, 9, [0.27, 0.215, 0.175], 0.8), { roughness: 0.95, bump: 3 });
  const stone = stuff(stoneSurface(kit, 10), { roughness: 0.92, bump: 2.6 });
  const iron = stuff(grainSurface(kit, 11, 10, 10), { roughness: 0.5, metalness: 0.75, bump: 1, tint: 0x3a3a3e });
  const cloth = stuff(clothSurface(kit, [0.56, 0.33, 0.22], 0, 12), { roughness: 0.96, bump: 1.6 });
  const soot = stuff(grainSurface(kit, 13, 5, 5), { roughness: 1, bump: 2, tint: 0x1c1714 });
  const deckWood = stuff(boardSurface(kit, 14), { roughness: 0.82, bump: 2.4, tint: 0xd9cfc0 });

  // ---- walls ---------------------------------------------------------------
  const R = 0.17;
  const rise = 0.29;
  const run = (from: number, to: number, y: number, fixed: number, alongZ: boolean) => {
    if (to - from < 0.05) return;
    const shape = log(to - from, R, 0.32);
    const mid = (from + to) / 2;
    if (alongZ) batch.add(logWall, shape, fixed, y, mid, 0, Math.PI / 2, 0); else batch.add(logWall, shape, mid, y, fixed);
  };
  const WINDOW = { x: 2.65, low: 0.86, high: 2.9 };
  const DOOR = { z0: 1.05, z1: 2.1, high: 2.16 };
  for (let i = 0; i < 11; i += 1) {
    const y = 0.12 + i * rise;
    if (y > WINDOW.low - 0.1 && y < WINDOW.high + 0.1) { run(-6, -WINDOW.x, y, -4.1, false); run(WINDOW.x, 6, y, -4.1, false); } else run(-6, 6, y, -4.1, false);
    run(-6, 6, y, 4.1, false);
    const side = y + rise / 2;
    const reach = Math.min(4.5, (4.86 - side) / 0.463);
    run(-reach, reach, side, -5.6, true);
    if (side < DOOR.high + 0.1) { run(-4.5, DOOR.z0, side, 5.6, true); run(DOOR.z1, 4.5, side, 5.6, true); } else run(-reach, reach, side, 5.6, true);
  }
  run(-4.5, 4.5, -0.02, -5.6, true);
  run(-4.5, 4.5, -0.02, 5.6, true);
  // Skirting boards, so no daylight creeps in along the floor.
  for (const side of [-1, 1]) batch.add(beam, plank(11.1, 0.2, 0.06, 0.6), 0, 0.09, side * 3.91);
  batch.add(beam, plank(0.06, 0.2, 7.8, 0.6), -5.41, 0.09, 0);
  batch.add(beam, plank(0.06, 0.2, 5, 0.6), 5.41, 0.09, -1.5);
  batch.add(beam, plank(0.06, 0.2, 1.75, 0.6), 5.41, 0.09, 3.04);
  for (let y = 3.42; y < 4.9; y += rise) {
    const half = (5.02 - y) / 0.463;
    for (const x of [-5.6, 5.6]) run(-half, half, y, x, true);
  }
  block(-6, 6, -4.4, -3.85);
  block(-6, 6, 3.85, 4.4);
  block(-5.9, -5.35, -4.4, 4.4);
  block(5.35, 5.85, -4.4, DOOR.z0);
  block(5.35, 5.85, DOOR.z1, 4.4);

  // Roof: boards inside, shingles out, rafters and tie beams under them.
  for (const side of [-1, 1]) {
    batch.add(ceiling, plank(12.6, 0.07, 5.6, 0.45), 0, 3.86, side * 2.47, side * 0.434, 0, 0);
    batch.add(shingle, plank(12.8, 0.1, 5.75, 0.3), 0, 4.0, side * 2.5, side * 0.434, 0, 0);
    for (let i = 0; i < 8; i += 1) batch.add(shingle, plank(12.86, 0.05, 0.72, 0.5), 0, 5.02 - (0.35 + i * 0.66) * 0.42 + 0.075, side * (0.35 + i * 0.66) * 0.907 * 1.0, side * 0.5, 0, 0);
    for (let x = -5.2; x <= 5.3; x += 1.3) batch.add(beam, plank(0.1, 0.17, 5.2, 0.5), x, 3.76, side * 2.4, side * 0.434, 0, 0);
  }
  batch.add(beam, log(12.6, 0.13, 0.4), 0, 4.86, 0);
  for (const x of [-3.1, 0.4, 3.1]) batch.add(beam, log(8.4, 0.13, 0.4), x, 3.04, 0, 0, Math.PI / 2, 0);

  batch.add(floor, plank(11.4, 0.12, 8.4, 0.62), 0, -0.06, 0);
  batch.add(stone, plank(11.7, 1.3, 8.7, 0.45), 0, -0.78, 0);

  // ---- the big window --------------------------------------------------------
  const mid = (WINDOW.low + WINDOW.high) / 2;
  const tall = WINDOW.high - WINDOW.low;
  batch.add(pale, plank(WINDOW.x * 2 + 0.36, 0.14, 0.46, 0.5), 0, WINDOW.high + 0.05, -4.08);
  batch.add(pale, plank(WINDOW.x * 2 + 0.5, 0.07, 0.62, 0.5), 0, WINDOW.low - 0.035, -3.99);
  for (const x of [-WINDOW.x - 0.06, WINDOW.x + 0.06]) batch.add(pale, plank(0.14, tall + 0.1, 0.46, 0.5), x, mid, -4.08);
  for (const x of [-0.92, 0.92]) batch.add(pale, plank(0.06, tall, 0.09, 0.5), x, mid, -4.12);
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(WINDOW.x * 2, tall),
    new THREE.MeshStandardMaterial({ color: 0xdfeaf2, transparent: true, opacity: 0.035, roughness: 1, metalness: 0, depthWrite: false }),
  );
  glass.position.set(0, mid, -4.12);
  scene.add(glass);
  // Plain curtains, tied back.
  const linen = stuff(clothSurface(kit, [0.78, 0.7, 0.56], 0, 15), { roughness: 0.95, bump: 1.4 });
  linen.side = THREE.DoubleSide;
  for (const side of [-1, 1]) {
    const curtain = new THREE.PlaneGeometry(0.62, 2.3, 26, 14);
    const at = curtain.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < at.count; i += 1) {
      const x = at.getX(i);
      const y = at.getY(i);
      const tie = 1 - 0.5 * Math.exp(-Math.pow((y + 0.35) * 2.4, 2));
      at.setXYZ(i, x * tie + side * 0.1 * (1 - tie), y, Math.sin(x * 46) * 0.035 * tie);
    }
    curtain.computeVertexNormals();
    batch.add(linen, curtain, side * (WINDOW.x + 0.2), 1.87, -3.6);
  }
  batch.add(iron, new THREE.CylinderGeometry(0.014, 0.014, 6.3, 8).rotateZ(Math.PI / 2), 0, 3.02, -3.6);

  // ---- the hearth ------------------------------------------------------------
  const H = 1.4;
  batch.add(stone, plank(1.3, 0.14, 2.5, 0.6), -4.8, 0.07, H);
  for (const side of [-1, 1]) batch.add(stone, plank(0.85, 1.3, 0.52, 0.6), -5.02, 0.7, H + side * 0.86);
  batch.add(stone, plank(0.85, 0.2, 2.24, 0.6), -5.02, 1.45, H);
  batch.add(soot, plank(0.1, 1.2, 1.3, 0.8), -5.36, 0.7, H);
  batch.add(soot, plank(0.8, 0.02, 1.24, 0.8), -5.02, 0.15, H);
  batch.add(beam, plank(0.42, 0.12, 2.5, 0.5), -4.78, 1.61, H);
  batch.add(stone, plank(0.56, 2.7, 1.72, 0.6), -5.16, 2.95, H);
  batch.add(stone, plank(0.5, 2.6, 1.0, 0.6), -5.2, 5, H);
  for (let i = 0; i < 3; i += 1) batch.add(iron, new THREE.CylinderGeometry(0.014, 0.014, 0.5, 6).rotateZ(Math.PI / 2), -4.9, 0.24, H - 0.3 + i * 0.3);
  block(-5.6, -4.2, H - 1.25, H + 1.25);
  // On the mantel: a jug, a candlestick and two pine cones.
  batch.add(stuff(grainSurface(kit, 16, 8, 8), { roughness: 0.4, bump: 0.6, tint: 0x5f7f8c }), new THREE.LatheGeometry([[0.001, 0], [0.07, 0.01], [0.085, 0.09], [0.05, 0.17], [0.045, 0.21], [0.06, 0.235]].map(([x, y]) => new THREE.Vector2(x, y)), 18), -4.72, 1.67, H + 0.98);
  for (const z of [-0.98, -0.8]) batch.add(beam, lump(0.055, 2, 0.35, z * 9), -4.7, 1.72, H + z);

  const flameMap = flameTexture(kit);
  const flames = Array.from({ length: 7 }, (_, i) => {
    const flame = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.92).translate(0, 0.42, 0), new THREE.MeshBasicMaterial({ map: flameMap, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, color: 0xffffff }));
    flame.position.set(-4.98 + (i % 3) * 0.08, 0.27, H - 0.33 + i * 0.11);
    flame.rotation.y = Math.PI / 2 + (i - 3) * 0.16;
    scene.add(flame);
    return flame;
  });
  const coal = new THREE.MeshStandardMaterial({ color: 0x2a1a12, emissive: 0xff5a1c, emissiveIntensity: 1.6, roughness: 1, bumpMap: soot.bumpMap, emissiveMap: soot.map });
  for (let i = 0; i < 4; i += 1) batch.add(i < 2 ? logWall : beam, log(0.72, 0.065, 1), -4.96 + (i % 2) * 0.14, 0.31 + Math.floor(i / 2) * 0.11, H, 0, Math.PI / 2 + (i - 1.5) * 0.3, 0);
  for (let i = 0; i < 12; i += 1) batch.add(coal, lump(0.045, 1, 0.3, i), -4.95 + (rand() - 0.5) * 0.34, 0.2, H + (rand() - 0.5) * 0.7);
  const fireLight = new THREE.PointLight(0xffc294, 8, 9, 1.8);
  fireLight.position.set(-4.35, 0.75, H);
  scene.add(fireLight);

  // Split logs in a basket by the fire.
  const wicker = stuff(clothSurface(kit, [0.55, 0.4, 0.22], 0, 17), { roughness: 0.95, bump: 3 });
  wicker.side = THREE.DoubleSide;
  batch.add(wicker, new THREE.CylinderGeometry(0.31, 0.25, 0.34, 20, 1, true), -4.55, 0.17, -0.35);
  block(-4.9, -4.2, -0.7, 0);
  const basketLogs = Array.from({ length: 5 }, (_, i) => {
    const piece = new THREE.Mesh(log(0.5, 0.062, 1, 8), logWall);
    piece.rotation.set(0, (i % 2) * 0.4, 1.1 + (i % 3) * 0.2);
    piece.position.set(-4.62 + (i % 3) * 0.1, 0.32, -0.5 + i * 0.08);
    piece.castShadow = true;
    scene.add(piece);
    return piece;
  });

  // ---- the player's easel ----------------------------------------------------
  const easel = (x: number, z: number, yaw: number, y: number, w: number, h: number, tilt: number, picture: Painting): THREE.Mesh => {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = yaw;
    const wood = new Batch();
    for (const side of [-1, 1]) wood.add(pale, plank(0.055, 2.05, 0.035, 0.7), side * 0.34, 0.99, -0.13, -tilt, 0, side * 0.075);
    wood.add(pale, plank(0.05, 1.75, 0.035, 0.7), 0, 0.84, -0.62, 0.32, 0, 0);
    wood.add(pale, plank(1.0, 0.05, 0.13, 0.7), 0, y - h / 2 - 0.02, 0.03 + (h / 2) * Math.sin(tilt) * 0.6);
    wood.add(pale, plank(0.66, 0.05, 0.03, 0.7), 0, 0.5, -0.03);
    wood.build(group);
    const panel = new THREE.Group();
    panel.position.set(0, y, 0.04);
    panel.rotation.x = -tilt;
    const back = new THREE.Mesh(plank(w + 0.012, h + 0.012, 0.03, 1), linen);
    back.castShadow = true;
    back.position.z = -0.018;
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, h), canvasLook(picture));
    sheet.receiveShadow = true;
    panel.add(back, sheet);
    group.add(panel);
    scene.add(group);
    return sheet;
  };
  const weave = strokeSurface(kit, 18, 0.25);
  function canvasLook(picture: Painting): THREE.MeshStandardMaterial {
    // A little of its own light, so the colours read true with the window behind it.
    return new THREE.MeshStandardMaterial({ map: picture.texture, emissiveMap: picture.texture, emissive: 0xffffff, emissiveIntensity: 0.3, bumpMap: weave.bump, bumpScale: 0.8, roughness: 0.62 });
  }
  const mineAt = { x: -0.72, y: 1.17, z: -1.1, yaw: 0.485, tilt: 0.23 };
  const sheet = easel(mineAt.x, mineAt.z, mineAt.yaw, mineAt.y, SHEET.w, SHEET.h, mineAt.tilt, mine);
  block(-1.3, -0.25, -1.75, -0.85);
  easel(3.75, -2.95, -0.5, 1.42, 1.02, 0.68, 0.12, his);
  block(3.2, 4.4, -3.6, -2.7);

  // ---- paints ------------------------------------------------------------------
  const station = new THREE.Group();
  station.position.set(0.95, 0, -0.72);
  station.rotation.y = -0.5;
  const table = new Batch();
  table.add(beam, plank(1.24, 0.05, 0.66, 0.6), 0, 0.79, -0.04);
  for (const x of [-0.54, 0.54]) for (const z of [-0.3, 0.22]) table.add(beam, plank(0.06, 0.77, 0.06, 0.6), x, 0.385, z);
  table.add(beam, plank(1.1, 0.04, 0.05, 0.6), 0, 0.3, -0.3);
  table.add(pale, plank(0.98, 0.07, 0.1, 0.8), 0, 0.85, -0.29);
  table.build(station);
  block(0.4, 1.55, -1.15, -0.3);

  const palette = new THREE.Group();
  palette.position.set(-0.1, 0.9, 0.06);
  palette.rotation.x = 0.42;
  const outline = new THREE.Shape();
  outline.absellipse(0, 0, 0.37, 0.235, 0, Math.PI * 2, false, 0);
  const hole = new THREE.Path();
  hole.absellipse(0.25, -0.1, 0.03, 0.038, 0, Math.PI * 2, true, 0);
  outline.holes.push(hole);
  const board = new THREE.Mesh(new THREE.ExtrudeGeometry(outline, { depth: 0.012, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2, curveSegments: 40 }).rotateX(-Math.PI / 2), pale);
  board.castShadow = true;
  board.receiveShadow = true;
  palette.add(board);
  const daub = strokeSurface(kit, 20, 0.8);
  const blobs = PIGMENTS.map((pigment, i) => {
    const a = Math.PI * (1.08 - (i / (PIGMENTS.length - 1)) * 1.16);
    const blob = new THREE.Mesh(lump(0.042, 3, 0.3, i * 3.1).scale(1, 0.46, 0.92), new THREE.MeshStandardMaterial({ color: pigment.tone, roughness: 0.28, bumpMap: daub.bump, bumpScale: 1.5 }));
    blob.position.set(Math.cos(a) * 0.295, 0.024, -Math.sin(a) * 0.17);
    blob.castShadow = true;
    palette.add(blob);
    return blob;
  });
  const puddleLook = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.3, bumpMap: daub.bump, bumpScale: 2 });
  const puddle = new THREE.Mesh(lump(0.1, 4, 0.2, 5).scale(1.25, 0.09, 0.72), puddleLook);
  puddle.position.set(-0.02, 0.018, 0.075);
  palette.add(puddle);
  station.add(palette);

  const rackTools: ToolModel[] = TOOLS.map((_, i) => {
    const model = buildTool(look, i);
    model.group.position.set(-0.38 + i * 0.19, 0.86, -0.29);
    model.group.scale.setScalar(1.25);
    model.group.rotation.set(0.05, 0, (i - 2) * -0.03);
    station.add(model.group);
    return model;
  });
  const jarGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.066, 0.17, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xe8f2f4, transparent: true, opacity: 0.26, roughness: 0.08, metalness: 0.1, side: THREE.DoubleSide, bumpMap: daub.bump, bumpScale: 0.2 }));
  jarGlass.position.set(0.42, 0.9, 0.1);
  const waterLook = new THREE.MeshStandardMaterial({ color: 0xb9ced2, transparent: true, opacity: 0.55, roughness: 0.12, bumpMap: daub.bump, bumpScale: 0.3 });
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.06, 0.11, 20), waterLook);
  water.position.set(0.42, 0.873, 0.1);
  station.add(jarGlass, water);
  scene.add(station);
  station.updateMatrixWorld(true);
  const world = (object: THREE.Object3D, lift: number): THREE.Vector3 => object.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, lift, 0));

  // Somewhere to stand the bowl and dishes: within reach of the easel.
  const grindAt = { x: 1.95, z: 0.1 };
  block(grindAt.x - 0.24, grindAt.x + 0.24, grindAt.z - 0.24, grindAt.z + 0.24);
  // No wedge between the stand and the paint table to catch a walker in.
  block(1.5, grindAt.x, -0.7, grindAt.z + 0.05);
  // The flower box on the porch stands against the rail.
  block(6.15, 7.35, -4.6, -4.05);

  // ---- comforts ------------------------------------------------------------------
  const rug = new THREE.Mesh(new THREE.CircleGeometry(1, 56).rotateX(-Math.PI / 2).scale(1.95, 1, 1.35), stuff(rugSurface(kit, 21), { roughness: 1, bump: 4 }));
  rug.position.set(-0.3, 0.012, 1.35);
  rug.receiveShadow = true;
  scene.add(rug);
  // An armchair by the fire.
  const chair = new Batch();
  chair.add(cloth, plank(0.82, 0.24, 0.8, 1.2), 0, 0.36, 0);
  chair.add(cloth, plank(0.72, 0.14, 0.68, 1.2), 0, 0.53, 0.05);
  chair.add(cloth, plank(0.84, 0.86, 0.2, 1.2), 0, 0.72, -0.4, -0.16, 0, 0);
  for (const side of [-1, 1]) {
    chair.add(cloth, plank(0.17, 0.36, 0.84, 1.2), side * 0.46, 0.5, 0);
    chair.add(cloth, new THREE.CylinderGeometry(0.1, 0.1, 0.84, 14).rotateX(Math.PI / 2), side * 0.46, 0.68, 0);
    for (const z of [-0.32, 0.32]) chair.add(beam, new THREE.CylinderGeometry(0.03, 0.022, 0.24, 8), side * 0.38, 0.12, z);
  }
  const chairGroup = new THREE.Group();
  chair.build(chairGroup);
  chairGroup.position.set(-3.2, 0, 2.95);
  chairGroup.rotation.y = -2.2;
  scene.add(chairGroup);
  block(-3.75, -2.65, 2.4, 3.5);

  // A shelf of books, jars and spare canvases along the back wall.
  const shelf = { x: 4.1, z: 3.62 };
  for (const y of [0.1, 0.62, 1.14, 1.66]) batch.add(beam, plank(1.9, 0.04, 0.34, 0.6), shelf.x, y, shelf.z);
  for (const x of [-0.95, 0.95]) batch.add(beam, plank(0.05, 1.72, 0.36, 0.6), shelf.x + x, 0.86, shelf.z);
  block(3.1, 5.1, 3.4, 3.9);
  const covers = [0x7a2f24, 0x2f4a4e, 0x8a6a34, 0x3d4a2c, 0x5a3a52, 0xb79a68].map((tint, i) => stuff(clothSurface(kit, [0.9, 0.88, 0.84], 0, 30 + i), { roughness: 0.85, bump: 0.8, tint }));
  for (const y of [0.12, 0.64, 1.16]) {
    let x = -0.88;
    while (x < 0.7) {
      const w = 0.03 + rand() * 0.04;
      const h = 0.24 + rand() * 0.16;
      if (rand() < 0.14) { x += 0.14; continue; }
      batch.add(covers[Math.floor(rand() * covers.length)], plank(w, h, 0.2 + rand() * 0.05, 2), shelf.x + x + w / 2, y + h / 2, shelf.z + 0.02, 0, 0, rand() < 0.12 ? 0.12 : 0);
      x += w + 0.004;
    }
  }
  for (let i = 0; i < 5; i += 1) batch.add(covers[(i * 2) % 6], new THREE.CylinderGeometry(0.05, 0.05, 0.13, 14), shelf.x - 0.7 + i * 0.3, 1.745, shelf.z);
  // Blank canvases leaning by the wall.
  for (let i = 0; i < 3; i += 1) batch.add(linen, plank(0.95 - i * 0.12, 0.66 - i * 0.05, 0.025, 1), 2.35 + i * 0.05, 0.34, 3.62 - i * 0.07, -0.2, 0, 0);
  // Ferns in pots.
  const leaf = stuff(strokeSurface(kit, 33, 1.4), { roughness: 0.75, bump: 1.4, tint: 0x4f7a3a });
  leaf.side = THREE.DoubleSide;
  const clay = stuff(grainSurface(kit, 34, 7, 7), { roughness: 0.85, bump: 1, tint: 0xb0633f });
  const fern = (x: number, y: number, z: number, s: number) => {
    batch.add(clay, new THREE.CylinderGeometry(0.15 * s, 0.11 * s, 0.24 * s, 18), x, y + 0.12 * s, z);
    for (let i = 0; i < 20; i += 1) {
      const frond = new THREE.PlaneGeometry(0.085 * s, 0.62 * s, 2, 7).translate(0, 0.31 * s, 0);
      const at = frond.getAttribute('position') as THREE.BufferAttribute;
      const droop = 0.5 + rand() * 0.8;
      for (let k = 0; k < at.count; k += 1) {
        const f = at.getY(k) / (0.62 * s);
        const w = Math.sin(Math.min(1, f * 1.05 + 0.08) * Math.PI);
        at.setXYZ(k, at.getX(k) * w, at.getY(k) * (1 - f * droop * 0.45), f * f * droop * 0.42 * s + Math.abs(at.getX(k)) * 0.5);
      }
      frond.computeVertexNormals();
      batch.add(leaf, frond, x, y + 0.22 * s, z, 0, (i / 20) * Math.PI * 2 + rand(), 0);
    }
  };
  fern(-4.9, 0, -3.35, 1.5);
  block(-5.3, -4.6, -3.8, -3);
  fern(-2.15, WINDOW.low, -3.88, 0.62);
  fern(5.0, 0, 0.3, 1.2);
  block(4.75, 5.35, 0.05, 0.55);

  // A lantern over the easels and one on the deck.
  const lampGlow = new THREE.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffc070, emissiveIntensity: 1.6, roughness: 0.4, bumpMap: daub.bump, bumpScale: 0.2 });
  const lantern = (x: number, y: number, z: number, cord: number) => {
    batch.add(lampGlow, new THREE.CylinderGeometry(0.055, 0.065, 0.16, 12), x, y, z);
    batch.add(iron, new THREE.ConeGeometry(0.13, 0.09, 14, 1, true), x, y + 0.13, z);
    batch.add(iron, new THREE.CylinderGeometry(0.08, 0.08, 0.02, 14), x, y - 0.09, z);
    if (cord > 0) batch.add(iron, new THREE.CylinderGeometry(0.006, 0.006, cord, 5), x, y + 0.16 + cord / 2, z);
  };
  batch.noShadow(lampGlow);
  lantern(0.4, 2.52, 1.0, 0.3);
  const lamp = new THREE.SpotLight(0xffdfb4, 20, 9, 1.24, 0.85, 1.6);
  lamp.position.set(0.4, 2.62, 1.35);
  lamp.target.position.set(1.1, 0.9, -1.6);
  scene.add(lamp, lamp.target);
  const evening = new THREE.Color(0x8fa6d8);
  const airLight = new THREE.PointLight(0xcfe0f0, 5, 10, 1.6);
  airLight.position.set(0, 2.1, -3);
  scene.add(airLight);

  // ---- the dark under things: soft patches where furniture meets the floor ------
  const gloom = new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0x000000, transparent: true, opacity: 0.62, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const gloomy = new Batch();
  gloomy.noShadow(gloom);
  const under = (x: number, z: number, w: number, d: number, yaw = 0, y = 0.006): void => {
    gloomy.add(gloom, new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), x, y, z, 0, yaw, 0);
  };
  under(0.95, -0.74, 2.0, 1.3, -0.5);
  under(-0.8, -1.25, 1.7, 1.4, 0.485);
  under(3.75, -3.1, 1.5, 1.3, -0.5);
  under(4.55, -2.0, 0.95, 0.85);
  under(-3.2, 2.95, 1.9, 1.8, -2.2);
  under(-4.55, -0.35, 1.15, 1.15);
  under(4.1, 3.6, 2.9, 1.1);
  under(grindAt.x, grindAt.z, 1.1, 1.1);
  under(-4.9, -3.35, 1.0, 1.0);
  under(5.0, 0.3, 0.85, 0.85);
  under(2.35, 3.6, 1.6, 0.7);
  under(-3.98, H, 1.1, 3.1);
  // Along the foot of each wall.
  under(0, -3.86, 12, 1.0);
  under(0, 3.86, 12, 1.0);
  under(-5.36, 0, 1.0, 8.6);
  under(5.36, -1.6, 1.0, 5.6);
  // On the deck: the woodpile, the bench, the wall.
  under(6.1, -2.1, 1.3, 2.2);
  under(8.7, 1.9, 1.0, 2.3);
  gloomy.build(scene);

  // ---- pictures on the wall ----------------------------------------------------
  const frameAt = (x: number, y: number, z: number, yaw: number, w: number, h: number) => {
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    for (const side of [-1, 1]) {
      batch.add(pale, plank(w + 0.16, 0.08, 0.06, 0.8), x, y + side * (h / 2 + 0.04), z, 0, yaw, 0);
      batch.add(pale, plank(0.08, h, 0.06, 0.8), x + side * (w / 2 + 0.04) * c, y, z - side * (w / 2 + 0.04) * s, 0, yaw, 0);
    }
  };
  const HUNG = { x: -4.84, y: 2.42, z: H };
  frameAt(HUNG.x, HUNG.y, HUNG.z, Math.PI / 2, SHEET.w, SHEET.h);
  batch.add(beam, plank(0.02, SHEET.h, SHEET.w, 0.6), HUNG.x - 0.02, HUNG.y, HUNG.z);
  const gallery = [-2.6, -0.6, 1.4].map((x) => {
    frameAt(x, 1.85, 3.88, Math.PI, 1.05, 0.7);
    const picture = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.7), new THREE.MeshStandardMaterial({ color: 0xcfc4ae, bumpMap: weave.bump, bumpScale: 0.8, roughness: 0.7 }));
    picture.position.set(x, 1.85, 3.875);
    picture.rotation.y = Math.PI;
    picture.receiveShadow = true;
    scene.add(picture);
    return picture;
  });

  // ---- the door ------------------------------------------------------------------
  for (const z of [DOOR.z0 - 0.02, DOOR.z1 + 0.02]) batch.add(pale, plank(0.44, DOOR.high + 0.1, 0.1, 0.5), 5.6, DOOR.high / 2, z);
  batch.add(pale, plank(0.44, 0.12, DOOR.z1 - DOOR.z0 + 0.24, 0.5), 5.6, DOOR.high + 0.05, (DOOR.z0 + DOOR.z1) / 2);
  const door = new THREE.Group();
  const leafBatch = new Batch();
  const wide = DOOR.z1 - DOOR.z0 - 0.08;
  for (let i = 0; i < 5; i += 1) leafBatch.add(beam, plank(0.05, DOOR.high - 0.04, wide / 5 - 0.008, 0.6), 0, DOOR.high / 2, -(i + 0.5) * (wide / 5));
  for (const y of [0.4, 1.75]) leafBatch.add(pale, plank(0.03, 0.14, wide - 0.06, 0.6), -0.035, y, -wide / 2);
  leafBatch.add(iron, new THREE.SphereGeometry(0.035, 12, 8), -0.07, 1.02, -wide + 0.1);
  leafBatch.build(door);
  door.position.set(5.62, 0.01, DOOR.z1 - 0.04);
  scene.add(door);
  let doorOpen = 0;
  let doorWanted = false;

  // ---- the deck ---------------------------------------------------------------------
  const dw = DECK.x1 - DECK.x0;
  const dd = DECK.z1 - DECK.z0;
  batch.add(deckWood, plank(dw, 0.1, dd, 0.62), (DECK.x0 + DECK.x1) / 2, -0.05, (DECK.z0 + DECK.z1) / 2);
  batch.add(beam, plank(dw + 0.06, 0.2, 0.1, 0.5), (DECK.x0 + DECK.x1) / 2, -0.18, DECK.z0);
  batch.add(beam, plank(0.1, 0.2, dd, 0.5), DECK.x1, -0.18, (DECK.z0 + DECK.z1) / 2);
  const rail = (x0: number, z0: number, x1: number, z1: number) => {
    const length = Math.hypot(x1 - x0, z1 - z0);
    const yaw = Math.atan2(-(z1 - z0), x1 - x0);
    batch.add(beam, plank(length, 0.06, 0.11, 0.6), (x0 + x1) / 2, 0.95, (z0 + z1) / 2, 0, yaw, 0);
    for (const y of [0.35, 0.65]) batch.add(beam, log(length, 0.035, 0.6, 7), (x0 + x1) / 2, y, (z0 + z1) / 2, 0, yaw, 0);
    const posts = Math.max(1, Math.round(length / 1.4));
    for (let i = 0; i <= posts; i += 1) batch.add(beam, plank(0.1, 1.7, 0.1, 0.6), x0 + ((x1 - x0) * i) / posts, 0.15, z0 + ((z1 - z0) * i) / posts);
    block(Math.min(x0, x1) - 0.06, Math.max(x0, x1) + 0.06, Math.min(z0, z1) - 0.06, Math.max(z0, z1) + 0.06);
  };
  rail(DECK.x0 + 0.3, DECK.z0, STEPS.x0, DECK.z0);
  rail(STEPS.x1, DECK.z0, DECK.x1, DECK.z0);
  rail(DECK.x1, DECK.z0, DECK.x1, DECK.z1);
  rail(DECK.x0 + 0.3, DECK.z1, DECK.x1, DECK.z1);
  for (let i = 0; i < 4; i += 1) batch.add(deckWood, plank(STEPS.x1 - STEPS.x0, 0.08, 0.42, 0.62), (STEPS.x0 + STEPS.x1) / 2, -0.12 - i * 0.14, DECK.z0 - 0.22 - i * 0.4);
  block(STEPS.x0 - 0.15, STEPS.x0, STEPS.far, DECK.z0);
  block(STEPS.x1, STEPS.x1 + 0.15, STEPS.far, DECK.z0);
  // Woodpile against the wall, a bench facing the valley.
  for (let row = 0; row < 5; row += 1) for (let i = 0; i < 8 - (row % 2); i += 1) batch.add(i % 3 === 0 ? beam : logWall, log(0.5, 0.082, 1, 8), 6.12, 0.09 + row * 0.145, -2.7 + i * 0.17 + (row % 2) * 0.085);
  block(5.7, 6.45, -2.9, -1.3);
  batch.add(beam, plank(0.42, 0.06, 1.6, 0.6), 8.7, 0.46, 1.9);
  for (const z of [1.25, 2.55]) batch.add(beam, plank(0.36, 0.44, 0.08, 0.6), 8.7, 0.22, z);
  block(8.45, 8.95, 1.1, 2.7);
  lantern(5.98, 2.1, 0.75, 0);
  batch.add(iron, plank(0.2, 0.03, 0.03, 1), 5.88, 2.28, 0.75);
  const porch = new THREE.PointLight(0xffb866, 0, 8, 1.8);
  porch.position.set(6.3, 2.0, 0.75);
  scene.add(porch);
  batch.build(scene);

  // Where the player's picture stands now, and where it will hang.
  const sheetHome = (sheet.parent ?? sheet) as THREE.Object3D;
  sheetHome.updateWorldMatrix(true, false);
  const homeAt = sheetHome.getWorldPosition(new THREE.Vector3());
  const homeTurn = sheetHome.getWorldQuaternion(new THREE.Quaternion());
  const hungAt = new THREE.Vector3(HUNG.x + 0.03, HUNG.y, HUNG.z);
  const hungTurn = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.PI / 2, 0));
  const homeParent = sheetHome.parent as THREE.Object3D;
  const homeLocal = { at: sheetHome.position.clone(), turn: sheetHome.quaternion.clone() };

  return {
    blocks,
    sheet,
    paints: blobs.map((blob) => world(blob, 0.01)),
    rack: rackTools.map((model) => world(model.group, 0.34)),
    jar: world(water, 0.06),
    hearth: new THREE.Vector3(-4.75, 0.6, H),
    basket: new THREE.Vector3(-4.55, 0.35, -0.35),
    woodpile: new THREE.Vector3(6.2, 0.5, -2.1),
    hook: hungAt,
    sill: new THREE.Vector3(1.62, WINDOW.low, -3.84),
    bobAt: new THREE.Vector3(4.55, 0, -2.0),
    grindAt,
    kettleAt: new THREE.Vector3(-4.42, 0.14, H + 0.92),
    setPuddle(tone, amount) {
      puddleLook.color.copy(tone);
      puddle.visible = amount > 0.05;
      const s = 0.7 + Math.min(1, amount / 4) * 0.4;
      puddle.scale.set(s, 1, s);
    },
    setWater(tone) { waterLook.color.copy(tone); },
    setTool(index) { rackTools.forEach((model, i) => { model.group.visible = i !== index; }); },
    setGallery(pictures) {
      gallery.forEach((mesh, i) => {
        const picture = pictures[i] ?? null;
        mesh.material.map = picture;
        mesh.material.color.set(picture ? 0xffffff : 0xcfc4ae);
        mesh.material.needsUpdate = true;
      });
    },
    hang(amount) {
      if (amount <= 0) {
        if (sheetHome.parent !== homeParent) homeParent.add(sheetHome);
        sheetHome.position.copy(homeLocal.at);
        sheetHome.quaternion.copy(homeLocal.turn);
        return;
      }
      if (sheetHome.parent !== scene) scene.add(sheetHome);
      const t = smooth(0, 1, amount);
      sheetHome.position.lerpVectors(homeAt, hungAt, t);
      sheetHome.position.y += Math.sin(t * Math.PI) * 0.55;
      sheetHome.position.z += Math.sin(t * Math.PI) * 0.5;
      sheetHome.quaternion.slerpQuaternions(homeTurn, hungTurn, t);
    },
    setLogs(count) { basketLogs.forEach((piece, i) => { piece.visible = i < count; }); },
    update(dt, clock, light, fire, walker) {
      const flicker = 0.86 + Math.sin(clock * 11.3) * 0.06 + Math.sin(clock * 23.7) * 0.05 + Math.sin(clock * 5.1) * 0.05;
      fireLight.intensity = (2.4 + fire * 8.6) * flicker * (0.8 + light.dusk * 0.2);
      coal.emissiveIntensity = 0.7 + fire * 1.6 * flicker;
      flames.forEach((flame, i) => {
        const lick = 0.62 + 0.24 * Math.sin(clock * (6.1 + i * 0.7) + i * 2.1) + 0.14 * Math.sin(clock * (13 + i) + i);
        flame.scale.set(0.75 + fire * 0.35, (0.25 + fire * 0.85) * lick, 1);
        flame.material.opacity = 0.35 + fire * 0.4;
      });
      // Towards night the window gives a little blue, which keeps the firelight gold instead of red.
      airLight.color.copy(light.horizon).lerp(evening, light.dusk * 0.7);
      airLight.intensity = 1.5 + light.fill * 5.5 + light.dusk * 1.6;
      lamp.intensity = 15 + light.dusk * 4;
      lampGlow.emissiveIntensity = 1.1 + light.dusk * 1.6;
      porch.intensity = light.dusk * 9;
      const near = Math.hypot(walker.x - 5.6, walker.z - (DOOR.z0 + DOOR.z1) / 2) < 1.75;
      const moved = near !== doorWanted;
      doorWanted = near;
      doorOpen += ((near ? 1 : 0) - doorOpen) * Math.min(1, dt * 4);
      door.rotation.y = -doorOpen * 1.75;
      return { door: moved };
    },
    embers: () => ({ x: -4.95 + (Math.random() - 0.5) * 0.3, y: 0.45, z: H + (Math.random() - 0.5) * 0.6 }),
  };
}
