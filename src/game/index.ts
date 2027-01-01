// Happy Little Trees: a day in a log cabin studio with Bob Ross. What the
// player dabs on the canvas takes root in the valley outside the window.
//
// This file is the day: where the player walks, what their hands do, what Bob
// Ross says about it, and how the light goes. The cabin is in studio.ts, the
// valley in valley.ts, what has been painted in growth.ts and painting.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { Beams } from './beams';
import { buildBob } from './bob';
import { BrushLoad, css, DISHES, PAINTS, PIGMENTS } from './colours';
import { setDay, skyUniforms, surroundings } from './daylight';
import { bunchShape, Forage, OWN_PETALS, WILDS, type Petals } from './forage';
import { Growth, MOST } from './growth';
import { Aims, AIMS, clockText, EVENING, HANG_FROM, LENGTHS, partOfDay, weatherAt, type AimId } from './hours';
import { Kettle, mugShape, Pocket } from './kettle';
import { heightAt, inPicture, JETTY, LAKE_Y, pathAt, seasonOf, SEASONS, standAt, VIEW, type Kind, type SeasonId } from './land';
import { clamp, smooth } from './noise';
import { clearOverlay, drawOverlay } from './overlay';
import { decode, encode, isLeafy, makeThing, Painting, plantOak, type Thing } from './painting';
import { Particles } from './particles';
import { bobsPicture, wallPictures } from './scripted';
import { Shade } from './shade';
import { acornShape, buildSquirrel } from './squirrel';
import { buildStudio, DECK, floorAt, SHEET } from './studio';
import { Hand, toolLook, TOOLS } from './tools';
import { treeKit } from './trees';
import { buildValley } from './valley';
import { Shower } from './weather';
import { Wildlife } from './wildlife';
import { Words, type Moment } from './words';

type Spot = 'canvas' | 'paint' | 'brush' | 'jar' | 'squirrel' | 'fire' | 'logs' | 'bob' | 'hook' | 'acorn'
  | 'bed' | 'patch' | 'soil' | 'bowl' | 'kettle' | 'gift';
interface Target { spot: Spot; index: number; at: THREE.Vector3; reach: number; radius: number }

const START = { x: 0.15, z: 0.55, yaw: 0.22, pitch: -0.1 };
const RADIUS = 0.26;
const EYE_UP = 1.62;
const HOLD_SECONDS = 1.1;
/** When, in the closing scene, the view leaves the window for the wall. */
const TO_WALL = 6.6;
/** The most bunches of petals one hand holds. */
const BUNCHES = 4;
const POINTS: Record<Kind, number> = { tree: 10, cloud: 15, mountain: 40, cabin: 40, flowers: 12, glow: 20 };
/** How near, on the canvas, a dab must fall to count as a second coat. */
const NEAR: Record<Kind, number> = { tree: 0.017, cloud: 0.05, mountain: 0.06, cabin: 0.05, flowers: 0.03, glow: 0.08 };
/** What a clean brush paints, so a dab always makes something. */
const PLAIN: Record<Kind, string> = { tree: '#2f6238', cloud: '#f7f4ee', mountain: '#6f7a92', cabin: '#8d5c36', flowers: '#e8c545', glow: '#f4c38c' };
const ACORNS: Array<[number, number]> = [
  [-1.6, 2.7], [2.4, 1.7], [4.5, 2.5], [7.1, 2.5], [8.8, -2.6], [7.2, -10], [6.1, -19], [11.5, -27], [2.4, -35], [9, -47], [-4.5, -58], [6.4, -68], [JETTY.x + 0.3, -94.5],
];

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.06, 1500);
  camera.rotation.order = 'YXZ';
  scene.add(camera);
  kit.renderer.toneMappingExposure = 1.0;
  scene.environment = surroundings(kit.renderer);
  const fog = new THREE.FogExp2(0xcfe0ea, 0.002);
  scene.fog = fog;

  // ---- the place -----------------------------------------------------------
  const trees = treeKit(kit);
  const valley = buildValley(kit, scene, trees);
  const growth = new Growth(kit, scene, trees);
  const mine = new Painting(kit, 1);
  const his = new Painting(kit, 0.5);
  const wall = [0, 1, 2].map(() => new Painting(kit, 0.4));
  const look = toolLook(kit);
  const studio = buildStudio(kit, scene, look, mine, his);
  const bob = buildBob(kit, look, studio.bobAt, new THREE.Vector3(3.75, 0, -2.95));
  scene.add(bob.group);
  const newAcorn = acornShape(kit);
  const squirrel = buildSquirrel(kit, scene, studio.sill, newAcorn);
  const hand = new Hand(kit, look);
  camera.add(hand.root);
  const pocket = new Pocket(kit, mugShape(kit)(), newAcorn());
  camera.add(pocket.root);
  const forage = new Forage(kit, scene, studio.grindAt);
  const kettle = new Kettle(kit, scene, studio.kettleAt);
  const wildlife = new Wildlife(kit, scene);
  const shower = new Shower(kit, scene);
  const beams = new Beams(kit, scene);
  const shade = new Shade(kit, scene, valley.standing);
  // What the squirrel leaves on the sill.
  const gift = bunchShape(kit)();
  gift.group.position.copy(studio.sill).add(new THREE.Vector3(-0.42, 0.035, 0.08));
  gift.group.rotation.set(1.25, 0, 0.5);
  gift.group.scale.setScalar(1.6);
  gift.group.visible = false;
  scene.add(gift.group);
  const particles = new Particles(kit.quality === 'low' ? 400 : 1100);
  scene.add(particles.points);
  const sound = createSound(kit);
  const words = new Words();

  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  const shadowSize = kit.quality === 'high' ? 2048 : 1024;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.camera.left = -13;
  sun.shadow.camera.right = 13;
  sun.shadow.camera.top = 13;
  sun.shadow.camera.bottom = -13;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 110;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.035;
  scene.add(sun, sun.target);
  // Shadows are drawn on every other frame: nothing here moves fast enough to show it, and it halves their cost.
  kit.renderer.shadowMap.autoUpdate = false;
  let odd = false;
  const air = new THREE.HemisphereLight(0xbcd4ee, 0x5a4a30, 0.8);
  scene.add(air);
  // The sun is always ahead of the window, so the open sky behind lights the near sides of things.
  const back = new THREE.DirectionalLight(0xdce6f4, 0.8);
  back.position.set(-14, 26, 40);
  scene.add(back);

  // One small light that answers every touch, wherever it happens.
  // Its falloff is gentle on purpose: grass or a hand right beside it must not flare.
  const touch = new THREE.PointLight(0xffd9a0, 0, 3.6, 0.55);
  scene.add(touch);
  let touchGlow = 0;
  const lightUp = (at: THREE.Vector3, tint: THREE.Color, strength = 1): void => {
    touch.position.copy(at);
    touch.position.y += 0.5;
    touch.color.copy(tint).lerp(new THREE.Color(1, 0.85, 0.6), 0.45);
    touchGlow = strength * (kit.reducedMotion ? 0.35 : 1);
  };

  // A ring of light on the grass, where an acorn would go in or petals would come from.
  const ringLook = new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.26, 0.34, 40).rotateX(-Math.PI / 2), ringLook);
  ring.visible = false;
  scene.add(ring);

  // A dark sheet before the lens, for the moment between the easel and the wall.
  const veilLook = new THREE.MeshBasicMaterial({ color: 0x120b06, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false });
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), veilLook);
  veil.position.z = -0.08;
  veil.renderOrder = 999;
  veil.visible = false;
  camera.add(veil);

  const layAcorn = (x: number, z: number, i: number): { model: THREE.Group; at: THREE.Vector3; back: number } => {
    const model = newAcorn();
    const y = floorAt(x, z);
    model.position.set(x, y + 0.03, z);
    model.rotation.set(1.3, i * 1.7, 0.4);
    model.scale.setScalar(1.7);
    scene.add(model);
    return { model, at: new THREE.Vector3(x, y + 0.06, z), back: 0 };
  };
  const acorns = ACORNS.map(([x, z], i) => layAcorn(x, z, i));

  const targets: Target[] = [
    ...studio.paints.map((at, index): Target => ({ spot: 'paint', index, at, reach: 2.7, radius: 0.062 })),
    ...forage.dishes.map((at, i): Target => ({ spot: 'paint', index: PIGMENTS.length + i, at, reach: 2.8, radius: 0.06 })),
    { spot: 'bowl', index: 0, at: forage.bowl, reach: 2.8, radius: 0.14 },
    { spot: 'kettle', index: 0, at: kettle.at, reach: 3, radius: 0.19 },
    { spot: 'gift', index: 0, at: gift.group.position, reach: 3.4, radius: 0.15 },
    ...forage.beds.map((bed, index): Target => ({ spot: 'bed', index, at: bed.at, reach: 3, radius: 0.5 })),
    ...studio.rack.map((at, index): Target => ({ spot: 'brush', index, at, reach: 2.8, radius: 0.085 })),
    { spot: 'jar', index: 0, at: studio.jar, reach: 2.7, radius: 0.1 },
    { spot: 'squirrel', index: 0, at: squirrel.at, reach: 3.4, radius: 0.24 },
    { spot: 'fire', index: 0, at: studio.hearth, reach: 3, radius: 0.5 },
    { spot: 'logs', index: 0, at: studio.basket, reach: 3.1, radius: 0.32 },
    { spot: 'logs', index: 1, at: studio.woodpile, reach: 3, radius: 0.5 },
    { spot: 'bob', index: 0, at: new THREE.Vector3(studio.bobAt.x, 1.45, studio.bobAt.z), reach: 4.2, radius: 0.4 },
    { spot: 'hook', index: 0, at: studio.hook, reach: 4.4, radius: 0.55 },
    ...acorns.map((acorn, index): Target => ({ spot: 'acorn', index, at: acorn.at, reach: 2.7, radius: 0.2 })),
  ];
  const always = targets.length;

  // ---- the day -------------------------------------------------------------
  const player = new THREE.Vector3(START.x, 0, START.z);
  const velocity = new THREE.Vector3();
  const offset = new THREE.Vector3();
  const reachTo = new THREE.Vector3();
  const nowhere = new THREE.Vector3(0, 0, 40);
  const buffer = new THREE.Vector2();
  const middle = new THREE.Vector2(0, 0);
  const ray = new THREE.Raycaster();
  const tone = new THREE.Color();
  const water = new THREE.Color(0xb9ced2);
  const load = new BrushLoad();
  const mixes = new Set<number>();
  const firsts = new Set<Kind>();
  const hisThings = bobsPicture();
  let yaw = START.yaw;
  let pitch = START.pitch;
  let eye = EYE_UP;
  let stride = 0;
  let tool = 0;
  let season: SeasonId = 'summer';
  let dayLength = LENGTHS.short;
  let day = 0.36;
  let clock = 0;
  /** Seconds since this day began: the pointer can jump as the mouse is captured, and that is not looking. */
  let begun = 0;
  let time = 0;
  let score = 0;
  let playing = false;
  let over = false;
  let closing = false;
  let finale = -1;
  let hungSound = false;
  let hold = 0;
  let fire = 0.8;
  let logsLeft = 5;
  let carryLogs = 0;
  let carryAcorns = 0;
  let found = 0;
  let fed = 0;
  let tended = 0;
  let washes = 0;
  let coats = 0;
  let visits = 0;
  let outside = 0;
  let sawLake = false;
  let everLoaded = false;
  let lastDab = 9;
  let dabU = -1;
  let dabV = -1;
  let sinceSaid = 0;
  let quietIn = 26;
  let hisDone = -1;
  const told = new Set<string>();
  const aims = new Aims();
  const petals: Petals[] = [];
  /** Painted flowers lately picked from, and how long until they can be again. */
  const picked = new Map<Thing, number>();
  let gathered = 0;
  let ground = 0;
  let petalPainted = 0;
  let planted = 0;
  let grownOaks = 0;
  let tea = 0;
  let teas = 0;
  let friends = 0;
  let friendIn = -1;
  let giftKind = -1;
  let giftIn = -1;
  let gifts = 0;
  let sawDeer = false;
  let news = '';
  let newsLeft = 0;
  let weather = { rain: 0, bow: 0 };
  const waiting: Array<{ moment: Moment; since: number }> = [];

  const say = (moment: Moment, first = false): void => {
    if (!first && sinceSaid < 8) return;
    // Something that matters waits its turn instead of cutting the last line short.
    if (first && sinceSaid < 4) { if (waiting.length < 3) waiting.push({ moment, since: time }); return; }
    const line = words.pick(moment);
    const seconds = 3 + line.length * 0.05;
    kit.hud.say(`Bob Ross: ${line}`, seconds);
    bob.speak(seconds * 0.8);
    sound.play('hum');
    sinceSaid = 0;
    quietIn = 24 + Math.random() * 16;
  };

  const plain = (kind: Kind): string => (kind === 'tree' ? SEASONS[season].tree : PLAIN[kind]);

  /** Paint the canvas again and tell the butterflies where things are. */
  const redraw = (): void => {
    mine.redraw(growth.things, season, growth.things.length / 20);
    wildlife.settle(growth.things, forage.beds.map((bed) => ({ x: bed.at.x, y: bed.at.y + 0.2, z: bed.at.z, tone: WILDS[bed.kind].petals.tone, size: 1.1 })));
  };

  /** Where the aims stand. One that has just been met is answered with light, a chord and a kind word. */
  const tally = (): void => {
    const now: Array<[AimId, number, Moment]> = [
      ['valley', growth.things.length, 'aim1'],
      ['kinds', firsts.size - (firsts.has('glow') && firsts.has('flowers') ? 1 : 0), 'aim2'],
      ['petal', petalPainted, 'aim3'],
      ['oaks', planted, 'aim4'],
      ['company', (fed > 0 ? 1 : 0) + (teas > 0 ? 1 : 0), 'aim5'],
    ];
    for (const [id, count, moment] of now) {
      const aim = aims.set(id, count);
      if (!aim) continue;
      news = `${aim.name}: done`;
      newsLeft = 4.5;
      score += 60;
      sound.play('aim');
      say(moment, true);
      camera.getWorldDirection(offset);
      const before = camera.position.clone().addScaledVector(offset, 1.9);
      // A warm glow from above, never a flash across the view.
      lightUp(new THREE.Vector3(camera.position.x, camera.position.y + 0.9, camera.position.z), new THREE.Color(1, 0.75, 0.35), 1.5);
      particles.burst(before.x, before.y + 0.25, before.z, kit.reducedMotion ? 10 : 46, 1.3, 1.7, 0.02, new THREE.Color(2.2, 1.5, 0.55), -0.5);
    }
  };

  /** Sparks where a thing stands out in the valley, brought near enough to be seen from the window. */
  const flourish = (thing: Thing, tint: THREE.Color): void => {
    const p = thing.place;
    const far = Math.min(150, p.depth);
    const scale = far / p.depth;
    const lift = thing.kind === 'cloud' ? 0 : p.size * 0.4 * thing.grown;
    particles.burst(p.x * scale, EYE_UP + (p.y + lift - EYE_UP) * scale, p.z * scale, kit.reducedMotion ? 6 : 22, Math.max(0.8, far * 0.045), 1.5, Math.max(0.05, far * 0.011), new THREE.Color(1.5, 1.15, 0.6).lerp(tint, 0.35), 0);
  };

  /** Bob Ross adds to his own picture as the hours go by. */
  const paintHis = (): void => {
    const want = playing || over ? Math.min(hisThings.length, 1 + Math.floor(day * 1.12 * hisThings.length)) : 15;
    if (want === hisDone) return;
    hisDone = want;
    his.redraw(hisThings.slice(0, want), season, want / 12);
  };

  /** The three frames by the door hold the player's last pictures, newest first. */
  const hangWall = (): void => {
    const own = wallPictures();
    wall.forEach((picture, i) => {
      const saved = kit.store.get(`wall${i + 1}`);
      if (typeof saved === 'string' && saved.length > 5) {
        const kept = decode(saved);
        picture.redraw(kept.things, kept.season, 1);
      } else {
        picture.redraw(own[i], i === 1 ? 'autumn' : 'summer', 1);
      }
    });
    studio.setGallery(wall.map((picture) => picture.texture));
  };

  const showLoad = (): void => {
    load.tone(tone);
    studio.setPuddle(tone, load.total);
    hand.wet(tone, load.clean ? 0 : 0.92);
  };

  const pickTool = (index: number): void => {
    tool = (index + TOOLS.length) % TOOLS.length;
    hand.hold(tool);
    studio.setTool(tool);
    sound.play('pick');
  };

  const wash = (): void => {
    hand.shake();
    if (load.clean) { sound.play('pick'); return; }
    water.lerp(load.tone(tone), 0.22);
    studio.setWater(water);
    load.wash();
    washes += 1;
    score += 2;
    sound.play('wash');
    particles.burst(studio.jar.x, studio.jar.y + 0.1, studio.jar.z, kit.reducedMotion ? 6 : 26, 0.9, 0.7, 0.012, tone.clone().addScalar(0.15), -2.4);
    lightUp(studio.jar, new THREE.Color(0.7, 0.9, 1), 0.5);
    showLoad();
    if (washes === 1 || Math.random() < 0.3) say('wash');
  };

  const dip = (index: number): void => {
    load.add(index);
    everLoaded = true;
    hand.stir();
    showLoad();
    sound.play('load');
    const at = index < PIGMENTS.length ? studio.paints[index] : forage.dishes[index - PIGMENTS.length];
    particles.burst(at.x, at.y + 0.02, at.z, 8, 0.24, 0.45, 0.011, PAINTS[index].tone, -1);
    lightUp(at, PAINTS[index].tone, 0.3);
    if (load.kinds >= 2 && !mixes.has(load.key())) {
      mixes.add(load.key());
      score += 15;
      if (load.kinds >= 4) say('mud'); else if (mixes.size === 1 || Math.random() < 0.3) say('mix');
    }
  };

  const dab = (u: number, v: number): void => {
    let kind = TOOLS[tool].kind;
    if (kind === 'glow' && v < (0 - VIEW.low) / (VIEW.high - VIEW.low) - 0.015) kind = 'flowers';
    if (load.clean) tone.set(plain(kind)); else load.tone(tone);
    tone.offsetHSL((Math.random() - 0.5) * 0.014, 0, (Math.random() - 0.5) * 0.035);
    hand.dab();
    lastDab = 0;
    dabU = u;
    dabV = v;
    sound.play(kind === 'mountain' ? 'knife' : 'dab');
    const full = growth.count(kind) >= MOST[kind];
    const near = growth.nearest(kind, u, v, full ? 9 : NEAR[kind]);
    let thing: Thing;
    if (near) {
      growth.recoat(near, tone);
      thing = near;
      coats += 1;
      score += 3;
      if (coats === 1) say('coat');
    } else {
      thing = makeThing(kind, u, v, tone, isLeafy(tone));
      growth.add(thing);
      score += POINTS[kind];
    }
    // Paint flies a little, and out in the valley the place it lands lights up.
    studio.sheet.localToWorld(reachTo.set((u - 0.5) * SHEET.w, (v - 0.5) * SHEET.h, 0.02));
    particles.burst(reachTo.x, reachTo.y, reachTo.z, 7, 0.3, 0.45, 0.012, tone, -1.4);
    if (kind !== 'glow') flourish(thing, tone);
    lightUp(reachTo, tone, 0.5);
    if (load.petals > 0.3) {
      particles.burst(reachTo.x, reachTo.y, reachTo.z, 10, 0.35, 1, 0.014, new THREE.Color(2, 1.7, 0.8), 0.25);
      if (!thing.petal) {
        thing.petal = true;
        petalPainted += 1;
        score += 10;
        if (petalPainted === 1) say('petalpaint', true);
      }
    }
    redraw();
    if (near) { sound.play('grow'); tally(); return; }
    sound.play(kind === 'tree' || kind === 'flowers' ? 'grow' : kind === 'glow' ? 'sky' : kind);
    const first = !firsts.has(kind);
    firsts.add(kind);
    if (first) score += 25;
    const moment: Moment = kind === 'tree' ? (thing.leafy ? 'leafy' : growth.count('tree') > 5 ? 'grove' : 'tree') : kind === 'glow' ? 'sky' : kind;
    if (first) say(moment, true); else if (Math.random() < 0.18) say(moment);
    tally();
  };

  const gather = (bunch: Petals, at: THREE.Vector3): void => {
    petals.push(bunch);
    gathered += 1;
    score += 8;
    hand.dab();
    sound.play('petal');
    lightUp(at, bunch.tone, 1);
    particles.burst(at.x, at.y + 0.1, at.z, kit.reducedMotion ? 8 : 26, 0.9, 1.3, 0.026, bunch.tone, -0.35);
    if (gathered === 1) say('petals', true);
  };

  /** Bob Ross puts a friend beside the player's newest tree, on the canvas and so in the valley. */
  const addFriend = (): void => {
    const trees = growth.things.filter((t) => t.kind === 'tree' && inPicture(t.place));
    const by = trees.length > 0 ? trees[trees.length - 1] : null;
    const side = !by || by.place.u < 0.5 ? 1 : -1;
    const tint = by ? by.tone.clone().offsetHSL(0.01, 0, 0.03) : new THREE.Color(SEASONS[season].tree);
    const thing = makeThing('tree', clamp((by ? by.place.u : 0.34) + side * (0.035 + Math.random() * 0.02), 0.03, 0.97), by ? by.place.v : 0.3, tint, isLeafy(tint));
    if (growth.count('tree') < MOST.tree) growth.add(thing);
    friends += 1;
    redraw();
    studio.sheet.localToWorld(reachTo.set((thing.place.u - 0.5) * SHEET.w, (thing.place.v - 0.45) * SHEET.h, 0.03));
    particles.burst(reachTo.x, reachTo.y, reachTo.z, 20, 0.3, 1.4, 0.014, new THREE.Color(2, 1.5, 0.7), 0.1);
    lightUp(reachTo, new THREE.Color(1, 0.8, 0.4), 1);
    flourish(thing, tint);
    sound.play('grow');
    say('friend', true);
    tally();
  };

  /** Grind the bunch picked first, and scrape it into a dish. */
  const grind = (at: THREE.Vector3): void => {
    const bunch = petals.shift();
    if (!bunch) { sound.play('pick'); return; }
    const to = forage.dishes[forage.grind(bunch)];
    ground += 1;
    score += 25;
    hand.stir();
    sound.play('grind');
    lightUp(at, bunch.tone, 1.3);
    particles.burst(at.x, at.y + 0.04, at.z, kit.reducedMotion ? 8 : 30, 0.45, 1.1, 0.014, bunch.tone, -0.3);
    particles.burst(to.x, to.y + 0.03, to.z, 12, 0.25, 0.9, 0.012, bunch.tone, 0.2);
    say('grind', ground === 1);
  };

  const plant = (at: THREE.Vector3): void => {
    if (carryAcorns <= 0) return;
    carryAcorns -= 1;
    planted += 1;
    score += 30;
    growth.add(plantOak(at.x, at.z, tone.set(SEASONS[season].leafy).offsetHSL((Math.random() - 0.5) * 0.03, 0, (Math.random() - 0.5) * 0.06)));
    hand.dab();
    sound.play('plant');
    lightUp(at, new THREE.Color(0.8, 1, 0.4), 1.6);
    particles.burst(at.x, at.y + 0.1, at.z, 16, 1.1, 0.7, 0.03, new THREE.Color(0.35, 0.22, 0.1), -3);
    particles.burst(at.x, at.y + 0.3, at.z, kit.reducedMotion ? 6 : 24, 0.8, 1.6, 0.03, new THREE.Color(0.8, 1.5, 0.4), 0.5);
    redraw();
    say('planted', planted === 1);
  };

  const act = (target: Target): void => {
    if (target.spot === 'paint') dip(target.index);
    else if (target.spot === 'brush') pickTool(target.index);
    else if (target.spot === 'jar') wash();
    else if (target.spot === 'acorn') {
      const acorn = acorns[target.index];
      acorn.back = 48;
      acorn.model.visible = false;
      carryAcorns += 1;
      found += 1;
      score += 5;
      sound.play('acorn');
      particles.burst(acorn.at.x, acorn.at.y, acorn.at.z, 8, 0.5, 0.6, 0.02, new THREE.Color(1, 0.7, 0.3), 0);
      lightUp(acorn.at, new THREE.Color(1, 0.7, 0.3), 0.6);
      if (found === 1) say('acorn', true);
    } else if (target.spot === 'bed') {
      if (petals.length >= BUNCHES || forage.beds[target.index].ready < 0.6) { sound.play('pick'); return; }
      gather(forage.pick(target.index), target.at);
    } else if (target.spot === 'patch') {
      const patch = growth.patchBy(target.at, 0.4);
      if (!patch || petals.length >= BUNCHES || (picked.get(patch) ?? 0) > 0) { sound.play('pick'); return; }
      picked.set(patch, 30);
      growth.pick(patch);
      gather({ name: OWN_PETALS, tone: patch.tone.clone() }, target.at);
    } else if (target.spot === 'gift') {
      if (petals.length >= BUNCHES) { sound.play('pick'); return; }
      gather(WILDS[giftKind].petals, target.at);
      giftKind = -1;
      gift.group.visible = false;
    } else if (target.spot === 'bowl') grind(target.at);
    else if (target.spot === 'soil') plant(target.at);
    else if (target.spot === 'kettle') {
      if (!kettle.ready || tea > 0) { sound.play('pick'); return; }
      kettle.pour();
      tea = 1;
      sound.play('pour');
      lightUp(target.at, new THREE.Color(1, 0.8, 0.5), 0.9);
      particles.burst(target.at.x, target.at.y + 0.1, target.at.z, 14, 0.35, 1.2, 0.05, new THREE.Color(0.3, 0.28, 0.26), 0.5);
    } else if (target.spot === 'squirrel') {
      if (carryAcorns <= 0 || squirrel.eating) { sound.play('pick'); return; }
      carryAcorns -= 1;
      fed += 1;
      score += 25;
      squirrel.feed();
      giftIn = 7.5;
      lightUp(squirrel.at, new THREE.Color(1, 0.75, 0.4), 0.9);
      particles.burst(squirrel.at.x, squirrel.at.y, squirrel.at.z + 0.1, 12, 0.4, 0.8, 0.014, new THREE.Color(1.4, 0.8, 0.35), 0.2);
      sound.play('squirrel');
      say('squirrel', fed === 1);
    } else if (target.spot === 'logs') {
      if (carryLogs >= 2 || (target.index === 0 && logsLeft <= 0)) { sound.play('pick'); return; }
      if (target.index === 0) { logsLeft -= 1; studio.setLogs(logsLeft); }
      carryLogs += 1;
      lightUp(target.at, new THREE.Color(1, 0.8, 0.5), 0.5);
      sound.play('pick');
    } else if (target.spot === 'fire') {
      if (carryLogs <= 0) return;
      carryLogs -= 1;
      tended += 1;
      score += 20;
      fire = 1.25;
      lightUp(studio.hearth, new THREE.Color(1, 0.55, 0.2), 1.8);
      sound.play('log');
      for (let i = 0; i < 26; i += 1) {
        const e = studio.embers();
        particles.emit({ x: e.x, y: e.y, z: e.z, vx: (Math.random() - 0.2) * 0.5, vy: 0.7 + Math.random() * 1.2, vz: (Math.random() - 0.5) * 0.4, life: 1.4, size: 0.022, r: 2.4, g: 1, b: 0.25, lift: 0.3, drag: 0.5 });
      }
      say('fire', tended === 1);
    } else if (target.spot === 'bob') {
      if (tea > 0) {
        tea = 0;
        teas += 1;
        score += 30;
        bob.sip(11);
        friendIn = 3.4;
        sound.play('gift');
        lightUp(target.at, new THREE.Color(1, 0.8, 0.5), 1.2);
        say('tea', true);
      } else {
        visits += 1;
        if (visits <= 3) score += 10;
        lightUp(target.at, new THREE.Color(1, 0.8, 0.5), 0.5);
        say('visit', true);
      }
    }
    tally();
  };

  const promptFor = (target: Target, input: InputState): string => {
    const key = input.device === 'touch' ? 'Use' : input.device === 'gamepad' ? 'X' : 'E';
    if (target.spot === 'canvas') return '';
    if (target.spot === 'paint') return load.clean ? PAINTS[target.index].name : `Mix in ${PAINTS[target.index].name.toLowerCase()}`;
    const full = petals.length >= BUNCHES;
    if (target.spot === 'bed') return full ? 'Your hand is full of petals' : forage.beds[target.index].ready < 0.6 ? 'Flowering again soon' : `${key}: pick ${WILDS[forage.beds[target.index].kind].plant}`;
    if (target.spot === 'patch') {
      const patch = growth.patchBy(target.at, 0.4);
      return full ? 'Your hand is full of petals' : patch && (picked.get(patch) ?? 0) > 0 ? 'Flowering again soon' : `${key}: pick from your wildflowers`;
    }
    if (target.spot === 'gift') return full ? 'Your hand is full of petals' : `${key}: take the squirrel's petals`;
    if (target.spot === 'bowl') return petals.length > 0 ? `${key}: grind ${petals[0].name.toLowerCase()}` : 'Bring petals here to make a paint';
    if (target.spot === 'soil') return inPicture(standAt(target.at.x, target.at.z, 8)) ? `${key}: plant an acorn. It joins your picture` : `${key}: plant an acorn here`;
    if (target.spot === 'kettle') return tea > 0 ? 'Bob Ross would like that tea' : kettle.ready ? `${key}: pour a cup of tea` : fire < 0.34 ? 'A log on the fire would warm it' : 'The kettle is warming up';
    if (target.spot === 'brush') return `${TOOLS[target.index].name}: paints ${TOOLS[target.index].paints}`;
    if (target.spot === 'jar') return load.clean ? 'The brush is clean' : 'Wash the brush';
    if (target.spot === 'acorn') return `${key}: pick up the acorn`;
    if (target.spot === 'squirrel') return squirrel.eating ? 'Busy with an acorn' : carryAcorns > 0 ? `${key}: feed the squirrel` : 'He trades petals for acorns';
    if (target.spot === 'logs') return carryLogs >= 2 ? 'Your arms are full' : target.index === 0 && logsLeft === 0 ? 'More logs out on the deck' : `${key}: take a log`;
    if (target.spot === 'fire') return carryLogs > 0 ? `${key}: put a log on the fire` : fire < 0.45 ? 'The fire could use a log' : 'A good warm fire';
    if (target.spot === 'bob') return tea > 0 ? `${key}: give Bob Ross his tea` : `${key}: talk with Bob Ross`;
    if (closing || time < HANG_FROM) return 'Your painting will hang here at sunset';
    return growth.things.length > 0 ? `Hold ${key}: hang your painting and end the day` : 'Your painting will hang here at sunset';
  };

  /** A next thing to try. Only ever a suggestion. */
  const suggestion = (): string => {
    const painted = growth.things.length;
    if (closing || day > 0.93) return 'Sunset. A few last touches';
    if (painted === 0) return everLoaded ? `Dab your canvas to paint ${TOOLS[tool].paints}` : 'Touch the brush to a colour';
    if (painted < 3) return 'Dab again. Watch the window';
    // Whatever is in hand comes first.
    if (tea > 0) return 'Take the tea to Bob Ross';
    if (petals.length > 0) return isInside() ? 'Grind your petals in the stone bowl' : 'Take the petals to the bowl by your easel';
    if (carryLogs > 0) return 'Put the log on the fire';
    if (forage.made > 0 && petalPainted === 0) return load.petals > 0.3 ? 'Dab your petal paint on the canvas' : 'Touch the brush to your petal paint';
    if (!firsts.has('cloud')) return 'Take the round brush. Paint clouds';
    if (ground === 0 && (day > 0.1 || firsts.size > 2)) return 'Pick petals from the box on the porch';
    if (!firsts.has('mountain')) return 'Take the palette knife. Paint a mountain';
    if (giftKind >= 0) return 'See what the squirrel left you';
    if (carryAcorns > 0 && fed === 0) return 'Feed the squirrel on the sill';
    if (carryAcorns > 0 && planted < 2) return 'Plant an acorn out in the meadow';
    if (kettle.ready && teas === 0) return 'The kettle is on the boil. Pour some tea';
    if (!firsts.has('cabin')) return 'Take the liner brush. Paint a little cabin';
    if (fed === 0) return 'Find an acorn for the squirrel';
    if (!firsts.has('glow') && !firsts.has('flowers')) return 'Take the wide brush. Colour the sky';
    if (planted < 2) return 'Find an acorn to plant outside';
    if (petalPainted < 3) return 'Paint more with your petal paint';
    if (teas === 0) return fire < 0.34 ? 'The kettle needs a log on the fire' : 'Tea soon. The kettle is warming';
    if (painted < 12) return 'Room for a few more trees';
    if (mixes.size < 3) return 'Mix a colour of your own';
    if (!sawLake) return 'Walk down to the lake';
    return 'Paint whatever you like';
  };

  /** The meadow under the ring: flowers of the player's own to pick from, or ground an acorn could go into. */
  const meadowAt = new THREE.Vector3();
  const softAt = (x: number, z: number): boolean => {
    if (x > -7.5 && x < 11 && z > -7.6 && z < 6) return false;
    return heightAt(x, z) > LAKE_Y + 0.5 && pathAt(x, z) < 0.35 && growth.roomAt(x, z) && !valley.wooded(x, z, 2.2);
  };
  const underfoot = (): Target | null => {
    const { origin, direction } = ray.ray;
    if (direction.y > 0.12) return null;
    let along = 0.8;
    while (along < 4.6 && origin.y + direction.y * along > heightAt(origin.x + direction.x * along, origin.z + direction.z * along)) along += 0.12;
    const flat = Math.max(0.05, Math.hypot(direction.x, direction.z));
    // Never right on top of the player's own feet, and never further than a few steps.
    const out = clamp(along * flat, 1.3, 3.6);
    const spot = (side: number): THREE.Vector3 => {
      const turn = Math.atan2(direction.x, direction.z) + side;
      const x = origin.x + Math.sin(turn) * out;
      const z = origin.z + Math.cos(turn) * out;
      return meadowAt.set(x, heightAt(x, z), z);
    };
    spot(0);
    if (direction.y < -0.08 && growth.patchBy(meadowAt, 0.4)) return { spot: 'patch', index: 0, at: meadowAt, reach: 6, radius: 1 };
    if (carryAcorns <= 0) return null;
    // A little to either side will do as well.
    for (const side of [0, 0.35, -0.35, 0.7, -0.7]) {
      spot(side);
      if (softAt(meadowAt.x, meadowAt.z)) return { spot: 'soil', index: 0, at: meadowAt, reach: 6, radius: 1 };
    }
    return null;
  };

  /** What the ring in the middle of the view is resting on. */
  const aimed = (): { target: Target | null; u: number; v: number } => {
    camera.updateMatrixWorld(true);
    ray.setFromCamera(middle, camera);
    const hit = ray.intersectObject(studio.sheet, false)[0];
    const canvasFar = hit && hit.distance < 3.4 ? hit.distance : Infinity;
    let best: Target | null = null;
    let least = 1;
    for (const target of targets) {
      if (target.spot === 'acorn' && acorns[target.index].back > 0) continue;
      if (target.spot === 'brush' && target.index === tool) continue;
      if (target.spot === 'paint' && target.index >= PIGMENTS.length && !forage.full(target.index - PIGMENTS.length)) continue;
      if (target.spot === 'gift' && giftKind < 0) continue;
      offset.copy(target.at).sub(ray.ray.origin);
      const along = offset.dot(ray.ray.direction);
      if (along < 0.1 || along > canvasFar || offset.length() > target.reach) continue;
      const off = Math.sqrt(Math.max(0, offset.lengthSq() - along * along)) / (target.radius + along * 0.012);
      if (off < least) { least = off; best = target; }
    }
    if (best) return { target: best, u: 0, v: 0 };
    if (hit && canvasFar < Infinity && hit.uv) return { target: { spot: 'canvas', index: 0, at: hit.point, reach: 3.4, radius: 1 }, u: hit.uv.x, v: hit.uv.y };
    return { target: isInside() ? null : underfoot(), u: 0, v: 0 };
  };

  const isInside = (): boolean => player.x > -5.7 && player.x < 5.6 && Math.abs(player.z) < 4.1;

  const collide = (): void => {
    for (let pass = 0; pass < 2; pass += 1) {
      for (const b of studio.blocks) {
        const nx = clamp(player.x, b.x0, b.x1);
        const nz = clamp(player.z, b.z0, b.z1);
        const dx = player.x - nx;
        const dz = player.z - nz;
        const d = Math.hypot(dx, dz);
        if (d >= RADIUS) continue;
        if (d > 0.0001) { player.x = nx + (dx / d) * RADIUS; player.z = nz + (dz / d) * RADIUS; continue; }
        // Inside the block: leave by the nearest side.
        const out = [player.x - b.x0, b.x1 - player.x, player.z - b.z0, b.z1 - player.z];
        const side = out.indexOf(Math.min(...out));
        if (side === 0) player.x = b.x0 - RADIUS;
        else if (side === 1) player.x = b.x1 + RADIUS;
        else if (side === 2) player.z = b.z0 - RADIUS;
        else player.z = b.z1 + RADIUS;
      }
    }
    const onDeck = player.x >= DECK.x0 - 0.2 && player.x < DECK.x1 + 0.2 && player.z > DECK.z0 - 1.9 && player.z < DECK.z1 + 0.2;
    if (!isInside() && !onDeck) { valley.keepIn(player); growth.resolve(player, RADIUS); }
  };

  /** Everything that lives whether or not a day is being played. */
  const animate = (dt: number): void => {
    clock += dt;
    weather = weatherAt(day, SEASONS[season].snow > 0);
    const { rain, bow } = weather;
    const light = setDay(day, rain, bow);
    fog.color.copy(light.horizon);
    fog.density = light.fog;
    sun.color.copy(light.sun);
    sun.intensity = light.strength;
    air.color.copy(light.zenith).lerp(new THREE.Color(1, 1, 1), 0.35);
    air.intensity = light.fill * 1.15 + light.dusk * 0.14;
    back.intensity = light.fill * 1.45;
    scene.environmentIntensity = 0.24 + light.fill * 0.34;
    // Shadows stay round the cabin, and follow a walker out into the meadow.
    const away = playing && Math.hypot(player.x, player.z) > 14;
    sun.target.position.set(away ? player.x : 1, away ? player.y : 0.5, away ? player.z : -0.5);
    valley.shadows(away);
    odd = !odd;
    if (odd) kit.renderer.shadowMap.needsUpdate = true;
    sun.position.copy(sun.target.position).addScaledVector(skyUniforms.uSun.value, 55);
    fire = Math.max(0.22, fire - dt / 170);
    const warm = clamp(fire, 0, 1);
    const moved = studio.update(dt, clock, light, warm, playing ? player : nowhere);
    if (moved.door && playing) sound.play('door');
    bob.update(dt, clock, camera.position);
    squirrel.update(dt, clock, playing ? player : nowhere, carryAcorns > 0, kit.reducedMotion);
    valley.update(dt, clock, light, camera, rain);
    shower.update(dt, SEASONS[season].snow > 0 ? 0 : rain, camera.position, light.horizon);
    growth.update(dt, clock, light, kit.reducedMotion, rain);
    forage.update(dt, clock, rain, kit.reducedMotion);
    kettle.update(dt, clock, warm, particles, kit.reducedMotion);
    const stepped = wildlife.update(dt, clock, day, rain, light.dusk, growth.count('tree'), playing ? player : nowhere, particles, kit.reducedMotion);
    if (stepped && playing) { sawDeer = true; score += 20; say('deer', true); }
    beams.update(light, day, rain, clock);
    shade.update(dt, light, wildlife.standing(), () => growth.standing());
    touchGlow = Math.max(0, touchGlow - dt * 1.9);
    touch.intensity = touchGlow * 2.6;
    paintHis();
    if (Math.random() < dt * (2 + warm * 6)) {
      const e = studio.embers();
      particles.emit({ x: e.x, y: e.y, z: e.z, vx: 0.05, vy: 0.5 + Math.random() * 0.6, vz: (Math.random() - 0.5) * 0.2, life: 1.2, size: 0.016, r: 2.2, g: 0.9, b: 0.25, lift: 0.2 });
    }
    if (Math.random() < dt * 5) {
      const mote = 0.12 + light.dusk * 0.1;
      particles.emit({ x: (Math.random() - 0.5) * 6, y: 0.5 + Math.random() * 2.1, z: -3.6 + Math.random() * 4.4, vx: 0.02, vy: -0.012, vz: 0.03, life: 7, size: 0.012, r: mote * 1.4, g: mote * 1.15, b: mote * 0.8 });
    }
    kit.renderer.getDrawingBufferSize(buffer);
    particles.update(dt, buffer.y, camera.fov);
    const inside = !playing || isInside();
    // Which ear the fire and the lake are nearer to.
    const right = camera.matrixWorld.elements;
    const pan = (x: number, z: number): number => {
      const dx = x - camera.position.x;
      const dz = z - camera.position.z;
      return ((dx * right[0] + dz * right[2]) / Math.max(1.5, Math.hypot(dx, dz))) * 0.7;
    };
    sound.update(dt, {
      fire: warm * (inside ? 1 : 0.05), outdoors: inside ? 0 : 1, water: inside ? 0 : smooth(-30, -76, player.z), dusk: light.dusk, rain,
      kettle: inside && kettle.ready ? 1 : 0, firePan: pan(studio.hearth.x, studio.hearth.z), lakePan: pan(camera.position.x * 0.4, -130),
    });
    hand.root.visible = playing && finale < 0;
    pocket.root.visible = hand.root.visible;
  };

  const place = (x: number, y: number, z: number, lookX: number, lookY: number, lookZ: number): void => {
    camera.position.set(x, y, z);
    camera.lookAt(lookX, lookY, lookZ);
  };

  /** The end of the day: the picture over the fire. */
  const wallView = (): void => {
    const wide = camera.aspect > 1.1;
    const sway = kit.reducedMotion ? 0 : Math.sin(clock * 0.16) * 0.12;
    place(-1.55 + (wide ? 0 : 0.7), 1.78, 1.4 + sway, studio.hook.x, wide ? 2.05 : 1.62, studio.hook.z + (wide ? 0.85 : 0));
  };

  /** The last light on the valley, seen from the window, before the picture goes up. */
  const duskView = (t: number): void => {
    const drift = kit.reducedMotion ? 0.5 : smooth(0, TO_WALL, t);
    place(0.35, 1.7, -2.05 - drift * 0.75, 0.1, 1.62, -12);
  };

  const finish = (): void => {
    over = true;
    playing = false;
    const n = growth.things.length;
    if (n > 0) {
      for (let i = 3; i > 1; i -= 1) {
        const older = kit.store.get(`wall${i - 1}`);
        if (typeof older === 'string') kit.store.set(`wall${i}`, older);
      }
      kit.store.set('wall1', encode(growth.things, season));
    }
    kit.end({
      won: true,
      title: n > 0 ? 'Your painting is on the wall' : 'A quiet day in the cabin',
      reason: n === 0
        ? 'The sun is down and the fire is warm. The canvas will be there tomorrow.'
        : petalPainted > 0
          ? 'The sun is down, the fire is warm, and fireflies are out over the colours you made.'
          : 'The sun is down, the fire is warm, and everything you painted is still standing in the valley.',
      results: [
        { label: 'In the valley', value: n === 0 ? 'A clear view' : `${n} thing${n === 1 ? '' : 's'}` },
        { label: 'Oaks planted', value: planted === 0 ? 'None' : `${planted}, ${grownOaks} grown` },
        { label: 'Petal paints', value: ground === 0 ? 'None' : `${ground}, used ${petalPainted}` },
        { label: 'Colours mixed', value: String(mixes.size) },
        { label: 'Company', value: fed + teas === 0 ? 'Quiet' : `Nuts ${fed}, tea ${teas}` },
        { label: 'Aims met', value: `${aims.met} of ${AIMS.length}` },
      ],
    });
  };

  // ---- drawing, with a soft glow on everything bright ------------------------
  // Now and then a surface seen exactly edge on gives one pixel that is not a number, or is thousands of times
  // too bright. The glow would smear it over the whole view, so it takes the colour of its neighbours first.
  const clean = {
    uniforms: { tDiffuse: { value: null } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform sampler2D tDiffuse;
      varying vec2 vUv;
      bool broken(vec3 c) { return any(isnan(c)) || any(isinf(c)) || max(c.r, max(c.g, c.b)) > 60.0; }
      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        if (broken(c)) {
          vec2 texel = 1.0 / vec2(textureSize(tDiffuse, 0));
          vec3 sum = vec3(0.0);
          float found = 0.0;
          for (int i = 0; i < 8; i += 1) {
            float a = float(i) * 0.7854;
            vec3 near = texture2D(tDiffuse, vUv + vec2(cos(a), sin(a)) * texel * 2.0).rgb;
            if (!broken(near)) { sum += near; found += 1.0; }
          }
          c = sum / max(1.0, found);
        }
        gl_FragColor = vec4(clamp(c, 0.0, 24.0), 1.0);
      }`,
  };
  // Last of all, the corners fall away a little and the shadows keep some warmth, like varnish on a picture.
  const varnish = {
    uniforms: { tDiffuse: { value: null } },
    vertexShader: clean.vertexShader,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      varying vec2 vUv;
      void main() {
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        vec2 p = vUv - 0.5;
        float light = dot(c, vec3(0.3, 0.59, 0.11));
        c = mix(vec3(light), c, 1.06);
        c += vec3(0.014, 0.009, 0.004) * (1.0 - light);
        c *= 1.0 - smoothstep(0.32, 0.86, length(p)) * 0.34;
        gl_FragColor = vec4(c, 1.0);
      }`,
  };
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer): void => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new ShaderPass(clean));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.26, 0.6, 1.0));
      composer.addPass(new OutputPass());
      composer.addPass(new ShaderPass(varnish));
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  /** The valley behind the title, painted already. */
  const demo = (): void => {
    growth.clear();
    for (const thing of bobsPicture()) growth.add(thing, true);
    for (const thing of growth.things) if (thing.kind === 'flowers') thing.petal = true;
    redraw();
    mine.redraw(growth.things.slice(0, 13), season, 0.7);
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      season = seasonOf(options.season ?? '');
      dayLength = options.day === 'long' ? LENGTHS.long : LENGTHS.short;
      day = 0; time = 0; score = 0; over = false; closing = false; finale = -1; hungSound = false; hold = 0;
      fire = 0.85; logsLeft = 5; carryLogs = 0; carryAcorns = 0; found = 0; fed = 0; tended = 0; washes = 0; coats = 0; visits = 0; outside = 0;
      sawLake = false; everLoaded = false; lastDab = 9; dabU = -1; dabV = -1; hisDone = -1;
      gathered = 0; ground = 0; petalPainted = 0; planted = 0; grownOaks = 0; tea = 0; teas = 0; friends = 0; friendIn = -1; giftKind = -1; giftIn = -1; gifts = 0;
      sawDeer = false; news = ''; newsLeft = 0; touchGlow = 0; sinceSaid = 9;
      told.clear();
      aims.clear();
      petals.length = 0;
      picked.clear();
      waiting.length = 0;
      forage.clear();
      wildlife.clear();
      kettle.heat = 0;
      gift.group.visible = false;
      ring.visible = false;
      bob.sip(0);
      // Acorns that yesterday's oaks let fall go with them.
      for (const extra of acorns.splice(ACORNS.length)) scene.remove(extra.model);
      targets.length = always;
      firsts.clear();
      mixes.clear();
      load.wash();
      water.set(0xb9ced2);
      studio.setWater(water);
      studio.setLogs(logsLeft);
      studio.hang(0);
      growth.clear();
      growth.setSnow(SEASONS[season].snow);
      valley.dress(season);
      redraw();
      hangWall();
      for (const acorn of acorns) { acorn.back = 0; acorn.model.visible = true; }
      particles.clear();
      player.set(START.x, 0, START.z);
      velocity.set(0, 0, 0);
      yaw = START.yaw;
      pitch = START.pitch;
      begun = 0;
      eye = EYE_UP;
      tool = 0;
      hand.hold(0);
      studio.setTool(0);
      showLoad();
      veil.visible = false;
      playing = true;
      say('hello', true);
    },
    update(dt: number, input: InputState) {
      time += dt;
      sinceSaid += dt;
      lastDab += dt;

      if (finale >= 0) {
        // First the valley at dusk from the window, then the picture going up on the wall.
        const before = finale;
        finale += dt;
        const fade = Math.max(1 - smooth(0.1, 0.9, finale), smooth(TO_WALL - 0.7, TO_WALL, finale) * (1 - smooth(TO_WALL + 0.1, TO_WALL + 0.9, finale)));
        veil.visible = finale < TO_WALL + 1;
        veilLook.opacity = fade;
        if (before < TO_WALL && finale >= TO_WALL) { player.set(-1.3, 0, 1.4); fire = Math.max(fire, 0.75); }
        if (finale >= TO_WALL) wallView(); else duskView(finale);
        studio.hang(clamp((finale - TO_WALL - 0.6) / 2.6, 0.001, 1));
        if (finale > TO_WALL + 3.1 && !hungSound) { hungSound = true; sound.play('hang'); say('hang', true); }
        kit.hud.meter('day', 'Daylight', null);
        for (const id of ['acorns', 'petals', 'logs', 'tea']) kit.hud.counter(id, '', null);
        animate(dt);
        clearOverlay(kit.hud.canvas);
        kit.hud.objective('');
        if (finale >= EVENING) finish();
        return;
      }
      day = Math.min(1, day + dt / (closing ? 90 : dayLength));

      // Look and walk.
      begun += dt;
      if (begun > 0.25) {
        yaw -= input.look.x;
        pitch = clamp(pitch + input.look.y, -1.25, 1.2);
      }
      const pace = isInside() ? 2.2 : 3.6;
      const goX = (-Math.sin(yaw) * input.move.y + Math.cos(yaw) * input.move.x) * pace;
      const goZ = (-Math.cos(yaw) * input.move.y - Math.sin(yaw) * input.move.x) * pace;
      const ease = 1 - Math.exp(-dt * 9);
      velocity.x += (goX - velocity.x) * ease;
      velocity.z += (goZ - velocity.z) * ease;
      player.x += velocity.x * dt;
      player.z += velocity.z * dt;
      collide();
      const inside = isInside();
      const speed = Math.hypot(velocity.x, velocity.z);
      const ground = floorAt(player.x, player.z);
      eye += (ground + EYE_UP - eye) * Math.min(1, dt * 11);
      player.y = ground;
      stride += speed * dt;
      const step = inside ? 0.72 : 0.95;
      if (stride > step) {
        stride -= step;
        const onJetty = player.z < JETTY.near && ground > LAKE_Y + 0.4;
        const onDeck = !inside && player.x > DECK.x0 - 0.2 && player.x < DECK.x1 && player.z > DECK.z0 - 1.6 && player.z < DECK.z1;
        sound.play(inside ? 'step' : onJetty || onDeck ? 'plank' : 'grass');
      }
      const bobbing = kit.reducedMotion ? 0 : Math.sin((stride / step) * Math.PI) * 0.014 * Math.min(1, speed / 2);
      camera.position.set(player.x, eye + bobbing, player.z);
      camera.rotation.set(pitch, yaw, 0);

      // Hands.
      const aim = aimed();
      const target = aim.target;
      const using = input.pressed('use') || input.pressed('primary');
      if (target?.spot === 'canvas') {
        const moved = Math.hypot((aim.u - dabU) * 1.5, aim.v - dabV);
        if ((using && lastDab > 0.08) || (input.held('primary') && lastDab > 0.17 && moved > 0.034)) dab(aim.u, aim.v);
      } else if (target?.spot === 'hook') {
        if (growth.things.length > 0 && !closing && time >= HANG_FROM && (input.held('use') || input.held('primary'))) {
          hold += dt / HOLD_SECONDS;
          if (hold >= 1) { hold = 0; closing = true; day = Math.max(day, 0.84); }
        } else hold = 0;
      } else if (target && using) act(target);
      else if (using) hand.dab();
      if (target?.spot !== 'hook') hold = 0;
      const onGrass = target !== null && (target.spot === 'soil' || target.spot === 'patch');
      ring.visible = onGrass;
      if (onGrass) {
        ring.position.copy(target.at);
        ring.position.y += 0.14;
        ringLook.opacity = kit.reducedMotion ? 0.6 : 0.5 + Math.sin(clock * 3.4) * 0.18;
        ring.scale.setScalar(target.spot === 'patch' ? 2 : 1);
      }
      if (input.pressed('secondary')) pickTool(tool + 1);
      if (input.pressed('dash')) wash();

      // Acorns fall again after a while.
      for (const acorn of acorns) {
        if (acorn.back <= 0) continue;
        acorn.back -= dt;
        if (acorn.back <= 0) acorn.model.visible = true;
      }

      // The hours, and what Bob Ross makes of them.
      if (!inside && player.x > DECK.x0) {
        if (outside === 0) { say('outside', true); score += 10; }
        outside += dt;
        if (!sawLake && player.z < JETTY.near) { sawLake = true; score += 30; say('lake', true); }
      }
      const once = (name: string, when: boolean, moment: Moment): void => { if (when && !told.has(name)) { told.add(name); say(moment, true); } };
      const snowy = SEASONS[season].snow > 0;
      once('forage', day > 0.11 && growth.things.length > 2 && gathered === 0, 'forage');
      once('kettle', kettle.ready, 'kettle');
      once('rain', day > 0.425, snowy ? 'snow' : 'rain');
      if (weather.bow > 0.25 && !told.has('chime')) { told.add('chime'); sound.play('bow'); }
      once('bow', day > 0.555, snowy ? 'clear' : 'bow');
      once('gold', day > 0.75, 'gold');
      once('dusk', day > 0.86 && petalPainted > 0, 'dusk');
      once('sunset', day > 0.94, 'sunset');
      // The newest thing first, and nothing the player has long since walked away from.
      if (waiting.length > 0 && sinceSaid > 4.2) {
        const next = waiting.pop();
        waiting.splice(0, waiting.length, ...waiting.filter((line) => time - line.since < 5));
        if (next && time - next.since < 9) say(next.moment, true);
      }

      // The squirrel pays for his acorn, Bob Ross for his tea, and a grown oak in acorns.
      if (giftIn > 0) {
        giftIn -= dt;
        if (giftIn <= 0) {
          giftKind = gifts % WILDS.length;
          gifts += 1;
          const tint = WILDS[giftKind].petals.tone;
          gift.petal.color.copy(tint).multiplyScalar(1.1);
          gift.group.visible = true;
          sound.play('gift');
          lightUp(gift.group.position, tint, 1.1);
          particles.burst(gift.group.position.x, gift.group.position.y + 0.05, gift.group.position.z, 16, 0.4, 1, 0.014, tint, 0.2);
          say('gift', gifts === 1);
        }
      }
      if (friendIn > 0) { friendIn -= dt; if (friendIn <= 0) addFriend(); }
      for (const oak of growth.ripe()) {
        grownOaks += 1;
        score += 20;
        for (const side of [0.9, -0.7]) {
          const acorn = layAcorn(oak.place.x + side, oak.place.z + 0.9, acorns.length);
          acorns.push(acorn);
          targets.push({ spot: 'acorn', index: acorns.length - 1, at: acorn.at, reach: 2.7, radius: 0.2 });
        }
        flourish(oak, oak.tone);
        sound.play('oak');
        say('oak', grownOaks === 1);
      }
      if (growth.changed()) redraw();
      picked.forEach((left, thing) => { if (left > 0) picked.set(thing, left - dt * (1 + weather.rain * 3)); });
      quietIn -= dt;
      if (quietIn <= 0) say(growth.things.length === 0 && time < 90 ? 'hint' : 'quiet');

      const toward = target && (target.spot === 'canvas' || target.spot === 'paint' || target.spot === 'jar' || target.spot === 'bowl') ? camera.worldToLocal(reachTo.copy(target.at)) : null;
      hand.update(dt, clock, toward, Math.min(1, speed / 2.4), camera.aspect < 0.8 ? 0.5 : 1, kit.reducedMotion);
      pocket.show(tea > 0 ? 'tea' : carryLogs > 0 ? 'log' : petals.length > 0 ? 'petals' : carryAcorns > 0 ? 'acorn' : '', petals.length > 0 ? petals[0].tone : null);
      pocket.update(dt, clock, Math.min(1, speed / 2.4), camera.aspect < 0.8, kit.reducedMotion);
      animate(dt);

      // Read-outs.
      const hud = kit.hud;
      hud.objective(suggestion());
      hud.meter('day', 'Daylight', 1 - day);
      hud.counter('time', 'Time', clockText(day));
      hud.counter('aims', 'Aims', `${aims.met}/${AIMS.length}`);
      hud.counter('acorns', 'Acorns', String(carryAcorns));
      hud.counter('petals', 'Petals', String(petals.length));
      hud.counter('logs', 'Logs', carryLogs > 0 ? String(carryLogs) : null);
      hud.counter('tea', 'Tea', tea > 0 ? String(tea) : null);
      newsLeft = Math.max(0, newsLeft - dt);
      load.tone(tone);
      const total = Math.max(0.001, load.total);
      drawOverlay(hud.canvas, hud.layout(), {
        prompt: target ? promptFor(target, input) : '',
        hold,
        live: target !== null,
        wet: target?.spot === 'canvas' ? (load.clean ? plain(TOOLS[tool].kind) : css(tone, 0, 0.95)) : '',
        tool: TOOLS[tool].name,
        paints: `Paints ${TOOLS[tool].paints}`,
        mix: load.clean ? 'rgba(232, 218, 188, 1)' : css(tone, 0, 1),
        parts: load.parts.map((part, i) => ({ tone: css(PAINTS[i].tone, 0, 1), share: part / total })).filter((part) => part.share > 0.02),
        part: partOfDay(day, SEASONS[season].snow > 0),
        aims: aims.rows(dt),
        news: newsLeft > 0 ? news : '',
        newsGlow: newsLeft / 4.5,
      });

      if (day >= 1) { finale = 0; ring.visible = false; closing = false; kit.hud.say(''); }
    },
    idle(dt: number) {
      if (over) {
        wallView();
      } else {
        // The title: the painted canvas, the valley and Bob Ross beyond it.
        if (playing) { playing = false; finale = -1; day = 0.36; studio.hang(0); demo(); }
        const t = kit.reducedMotion ? 0 : Math.sin(clock * 0.09);
        if (camera.aspect > 1.1) place(0.25 + t * 0.35, 1.7, 3.4, 0.05 + t * 0.12, 1.5, -3);
        else place(1.5 + t * 0.2, 1.66, 1.9, 2.0 + t * 0.1, 0.9, -3);
      }
      veil.visible = false;
      animate(dt);
      clearOverlay(kit.hud.canvas);
    },
    resize(width: number, height: number) {
      const aspect = width / Math.max(1, height);
      camera.fov = aspect < 0.8 ? 76 : aspect < 1.25 ? 68 : 60;
      camera.updateProjectionMatrix();
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress: clamp(finale >= 0 || over ? 1 : day, 0, 1),
        health: 1,
        stats: {
          painted: growth.things.length, trees: growth.count('tree'), clouds: growth.count('cloud'), mountains: growth.count('mountain'), cabins: growth.count('cabin'), flowers: growth.count('flowers'), skies: growth.count('glow'),
          secondCoats: coats, coloursMixed: mixes.size, onBrush: Number(load.total.toFixed(2)), tool, washes, carriedAcorns: carryAcorns, carriedLogs: carryLogs, found, fed, tended, talks: visits,
          gathered, ground, petalPainted, petals: petals.length, dishes: DISHES.filter((dish) => dish.name !== '').length, planted, grownOaks, tea, teas, friends, gifts, giftWaiting: giftKind >= 0 ? 1 : 0, deer: sawDeer ? 1 : 0,
          aimsMet: aims.met, kettle: Number(kettle.heat.toFixed(2)), rain: Number(weather.rain.toFixed(2)), daySeconds: Math.floor(time),
          fire: Number(clamp(fire, 0, 1).toFixed(2)), secondsOutside: Math.floor(outside), x: Number(player.x.toFixed(2)), z: Number(player.z.toFixed(2)),
        },
      };
    },
  };

  valley.dress(season);
  hangWall();
  demo();
  showLoad();
  hand.hold(0);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Happy Little Trees',
  tagline: 'A day of painting with Bob Ross',
  briefing: 'Dab trees, clouds, a mountain and a little cabin onto your canvas, and each one appears in the valley outside the window. Pick petals for new paints, feed the squirrel and share a pot of tea along the way. There are no mistakes, and at sunset your painting goes up on the wall.',
  theme: { accent: '#ffc46b', ink: '#fbf1dc', surface: '#24170d' },
  actions: { primary: 'Paint', secondary: 'Brush', use: 'Use', dash: 'Wash' },
  options: [
    { id: 'season', label: 'Hills', choices: [{ id: 'summer', label: 'Green' }, { id: 'autumn', label: 'Gold' }, { id: 'winter', label: 'White' }] },
    { id: 'day', label: 'Day', choices: [{ id: 'short', label: '6 minutes' }, { id: 'long', label: '8 minutes' }] },
  ],
  setup,
};
