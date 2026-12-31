// Happy Little Trees: a day in a log cabin studio with Bob Ross. What the
// player dabs on the canvas takes root in the valley outside the window.
//
// This file is the day: where the player walks, what their hands do, what Bob
// Ross says about it, and how the light goes. The cabin is in studio.ts, the
// valley in valley.ts, what has been painted in growth.ts and painting.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { createSound } from './audio';
import { buildBob } from './bob';
import { BrushLoad, css, PIGMENTS } from './colours';
import { setDay, skyUniforms, surroundings } from './daylight';
import { Growth, MOST } from './growth';
import { JETTY, LAKE_Y, seasonOf, SEASONS, VIEW, type Kind, type SeasonId } from './land';
import { clamp, smooth } from './noise';
import { clearOverlay, drawOverlay } from './overlay';
import { decode, encode, isLeafy, makeThing, Painting, type Thing } from './painting';
import { Particles } from './particles';
import { bobsPicture, wallPictures } from './scripted';
import { acornShape, buildSquirrel } from './squirrel';
import { buildStudio, DECK, floorAt, SHEET } from './studio';
import { Hand, toolLook, TOOLS } from './tools';
import { treeKit } from './trees';
import { buildValley } from './valley';
import { Words, type Moment } from './words';

type Spot = 'canvas' | 'paint' | 'brush' | 'jar' | 'squirrel' | 'fire' | 'logs' | 'bob' | 'hook' | 'acorn';
interface Target { spot: Spot; index: number; at: THREE.Vector3; reach: number; radius: number }

const START = { x: 0.15, z: 0.55, yaw: 0.16, pitch: -0.1 };
const RADIUS = 0.26;
const EYE_UP = 1.62;
const HOLD_SECONDS = 1.1;
const FINALE_SECONDS = 7;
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
  const particles = new Particles(kit.quality === 'low' ? 300 : 900);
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
  const air = new THREE.HemisphereLight(0xbcd4ee, 0x5a4a30, 0.8);
  scene.add(air);
  // The sun is always ahead of the window, so the open sky behind lights the near sides of things.
  const back = new THREE.DirectionalLight(0xdce6f4, 0.8);
  back.position.set(-14, 26, 40);
  scene.add(back);

  // A dark sheet before the lens, for the moment between the easel and the wall.
  const veilLook = new THREE.MeshBasicMaterial({ color: 0x120b06, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false });
  const veil = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), veilLook);
  veil.position.z = -0.08;
  veil.renderOrder = 999;
  veil.visible = false;
  camera.add(veil);

  const acorns = ACORNS.map(([x, z], i) => {
    const model = newAcorn();
    const y = floorAt(x, z);
    model.position.set(x, y + 0.03, z);
    model.rotation.set(1.3, i * 1.7, 0.4);
    model.scale.setScalar(1.7);
    scene.add(model);
    return { model, at: new THREE.Vector3(x, y + 0.06, z), back: 0 };
  });

  const targets: Target[] = [
    ...studio.paints.map((at, index): Target => ({ spot: 'paint', index, at, reach: 2.7, radius: 0.062 })),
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
  let dayLength = 300;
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
  let toldNoon = false;
  let toldGold = false;
  let toldSunset = false;

  const say = (moment: Moment, first = false): void => {
    if (!first && sinceSaid < 8) return;
    const line = words.pick(moment);
    const seconds = 3 + line.length * 0.05;
    kit.hud.say(`Bob Ross: ${line}`, seconds);
    bob.speak(seconds * 0.8);
    sound.play('hum');
    sinceSaid = 0;
    quietIn = 24 + Math.random() * 16;
  };

  const plain = (kind: Kind): string => (kind === 'tree' ? SEASONS[season].tree : PLAIN[kind]);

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
    showLoad();
    if (washes === 1 || Math.random() < 0.3) say('wash');
  };

  const dip = (index: number): void => {
    load.add(index);
    everLoaded = true;
    hand.stir();
    showLoad();
    sound.play('load');
    const at = studio.paints[index];
    particles.burst(at.x, at.y + 0.02, at.z, 6, 0.24, 0.4, 0.01, PIGMENTS[index].tone, -1);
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
    mine.redraw(growth.things, season, growth.things.length / 20);
    // Paint flies a little, and out in the valley the place it lands lights up.
    studio.sheet.localToWorld(reachTo.set((u - 0.5) * SHEET.w, (v - 0.5) * SHEET.h, 0.02));
    particles.burst(reachTo.x, reachTo.y, reachTo.z, 7, 0.3, 0.45, 0.012, tone, -1.4);
    const p = thing.place;
    if (kind !== 'glow') {
      const far = Math.min(150, p.depth);
      const scale = far / p.depth;
      const lift = kind === 'cloud' ? 0 : p.size * 0.4;
      particles.burst(p.x * scale, EYE_UP + (p.y + lift - EYE_UP) * scale, p.z * scale, kit.reducedMotion ? 6 : 22, far * 0.045, 1.5, far * 0.011, new THREE.Color(1.5, 1.15, 0.6).lerp(tone, 0.35), 0);
    }
    if (near) { sound.play('grow'); return; }
    sound.play(kind === 'tree' || kind === 'flowers' ? 'grow' : kind === 'glow' ? 'sky' : kind);
    const first = !firsts.has(kind);
    firsts.add(kind);
    if (first) score += 25;
    const moment: Moment = kind === 'tree' ? (thing.leafy ? 'leafy' : growth.count('tree') > 5 ? 'grove' : 'tree') : kind === 'glow' ? 'sky' : kind;
    if (first) say(moment, true); else if (Math.random() < 0.18) say(moment);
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
    } else if (target.spot === 'squirrel') {
      if (carryAcorns <= 0 || squirrel.eating) { sound.play('pick'); return; }
      carryAcorns -= 1;
      fed += 1;
      score += 25;
      squirrel.feed();
      sound.play('squirrel');
      say('squirrel', fed === 1);
    } else if (target.spot === 'logs') {
      if (carryLogs >= 2 || (target.index === 0 && logsLeft <= 0)) { sound.play('pick'); return; }
      if (target.index === 0) { logsLeft -= 1; studio.setLogs(logsLeft); }
      carryLogs += 1;
      sound.play('pick');
    } else if (target.spot === 'fire') {
      if (carryLogs <= 0) return;
      carryLogs -= 1;
      tended += 1;
      score += 20;
      fire = 1.25;
      sound.play('log');
      for (let i = 0; i < 26; i += 1) {
        const e = studio.embers();
        particles.emit({ x: e.x, y: e.y, z: e.z, vx: (Math.random() - 0.2) * 0.5, vy: 0.7 + Math.random() * 1.2, vz: (Math.random() - 0.5) * 0.4, life: 1.4, size: 0.022, r: 2.4, g: 1, b: 0.25, lift: 0.3, drag: 0.5 });
      }
      say('fire', tended === 1);
    } else if (target.spot === 'bob') {
      visits += 1;
      if (visits <= 3) score += 10;
      say('visit', true);
    }
  };

  const promptFor = (target: Target, input: InputState): string => {
    const key = input.device === 'touch' ? 'Use' : input.device === 'gamepad' ? 'X' : 'E';
    if (target.spot === 'canvas') return '';
    if (target.spot === 'paint') return load.clean ? PIGMENTS[target.index].name : `Mix in ${PIGMENTS[target.index].name.toLowerCase()}`;
    if (target.spot === 'brush') return `${TOOLS[target.index].name}: paints ${TOOLS[target.index].paints}`;
    if (target.spot === 'jar') return load.clean ? 'The brush is clean' : 'Wash the brush';
    if (target.spot === 'acorn') return `${key}: pick up the acorn`;
    if (target.spot === 'squirrel') return squirrel.eating ? 'Busy with an acorn' : carryAcorns > 0 ? `${key}: feed the squirrel` : 'The squirrel would like an acorn';
    if (target.spot === 'logs') return carryLogs >= 2 ? 'Your arms are full' : target.index === 0 && logsLeft === 0 ? 'More logs out on the deck' : `${key}: take a log`;
    if (target.spot === 'fire') return carryLogs > 0 ? `${key}: put a log on the fire` : fire < 0.45 ? 'The fire could use a log' : 'A good warm fire';
    if (target.spot === 'bob') return `${key}: talk with Bob Ross`;
    if (closing) return 'Your painting goes up at sunset';
    return growth.things.length > 0 ? `Hold ${key}: hang your painting and end the day` : 'Your painting will hang here tonight';
  };

  /** A next thing to try. Only ever a suggestion. */
  const suggestion = (): string => {
    const painted = growth.things.length;
    if (closing || day > 0.93) return 'Sunset. A few last touches';
    if (painted === 0) return everLoaded ? `Dab your canvas to paint ${TOOLS[tool].paints}` : 'Touch the brush to a colour';
    if (painted < 3) return 'Dab again. Watch the window';
    if (!firsts.has('mountain')) return 'Take the palette knife. Paint a mountain';
    if (!firsts.has('cloud')) return 'Take the round brush. Paint clouds';
    if (!firsts.has('cabin')) return 'Take the liner brush. Paint a little cabin';
    if (fed === 0) return carryAcorns > 0 ? 'Feed the squirrel on the sill' : 'Find an acorn for the squirrel';
    if (!firsts.has('glow') && !firsts.has('flowers')) return 'Brush colour into the sky';
    if (fire < 0.4) return carryLogs > 0 ? 'Put the log on the fire' : 'The fire is low. Fetch a log';
    if (mixes.size < 3) return 'Mix a colour of your own';
    if (!sawLake) return 'Walk down to the lake';
    return 'Paint whatever you like';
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
      offset.copy(target.at).sub(ray.ray.origin);
      const along = offset.dot(ray.ray.direction);
      if (along < 0.1 || along > canvasFar || offset.length() > target.reach) continue;
      const off = Math.sqrt(Math.max(0, offset.lengthSq() - along * along)) / (target.radius + along * 0.012);
      if (off < least) { least = off; best = target; }
    }
    if (best) return { target: best, u: 0, v: 0 };
    if (hit && canvasFar < Infinity && hit.uv) return { target: { spot: 'canvas', index: 0, at: hit.point, reach: 3.4, radius: 1 }, u: hit.uv.x, v: hit.uv.y };
    return { target: null, u: 0, v: 0 };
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
    const light = setDay(day);
    fog.color.copy(light.horizon);
    fog.density = light.fog;
    sun.color.copy(light.sun);
    sun.intensity = light.strength;
    air.color.copy(light.zenith).lerp(new THREE.Color(1, 1, 1), 0.35);
    air.intensity = light.fill * 1.15;
    back.intensity = light.fill * 1.05;
    scene.environmentIntensity = 0.24 + light.fill * 0.34;
    // Shadows stay round the cabin, and follow a walker out into the meadow.
    const away = playing && Math.hypot(player.x, player.z) > 14;
    sun.target.position.set(away ? player.x : 1, away ? player.y : 0.5, away ? player.z : -0.5);
    sun.position.copy(sun.target.position).addScaledVector(skyUniforms.uSun.value, 55);
    fire = Math.max(0.22, fire - dt / 170);
    const warm = clamp(fire, 0, 1);
    const moved = studio.update(dt, clock, light, warm, playing ? player : nowhere);
    if (moved.door && playing) sound.play('door');
    bob.update(dt, clock, camera.position);
    squirrel.update(dt, clock, playing ? player : nowhere, carryAcorns > 0, kit.reducedMotion);
    valley.update(dt, clock, light, camera);
    growth.update(dt, clock, light, kit.reducedMotion);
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
    sound.update(dt, { fire: warm * (inside ? 1 : 0.05), outdoors: inside ? 0 : 1, water: inside ? 0 : smooth(-30, -76, player.z), dusk: light.dusk });
    hand.root.visible = playing && finale < 0;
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
      reason: n > 0 ? 'The sun is down, the fire is warm, and everything you painted is still standing in the valley.' : 'The sun is down and the fire is warm. The canvas will be there tomorrow.',
      results: [
        { label: 'Trees', value: String(growth.count('tree')) },
        { label: 'Clouds', value: String(growth.count('cloud')) },
        { label: 'Mountains', value: String(growth.count('mountain')) },
        { label: 'Little cabins', value: String(growth.count('cabin')) },
        { label: 'Colours mixed', value: String(mixes.size) },
        { label: 'Squirrel fed', value: fed === 0 ? 'Not today' : fed === 1 ? 'Once' : fed === 2 ? 'Twice' : `${fed} times` },
      ],
    });
  };

  // ---- drawing, with a soft glow on everything bright ------------------------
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
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.26, 0.6, 1.0));
      composer.addPass(new OutputPass());
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x, sized.y); }
    composer.render();
  };

  /** The valley behind the title, painted already. */
  const demo = (): void => {
    growth.clear();
    for (const thing of bobsPicture()) growth.add(thing, true);
    mine.redraw(growth.things.slice(0, 13), season, 0.7);
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      season = seasonOf(options.season ?? '');
      dayLength = options.day === 'long' ? 600 : 300;
      day = 0; time = 0; score = 0; over = false; closing = false; finale = -1; hungSound = false; hold = 0;
      fire = 0.85; logsLeft = 5; carryLogs = 0; carryAcorns = 0; found = 0; fed = 0; tended = 0; washes = 0; coats = 0; visits = 0; outside = 0;
      sawLake = false; everLoaded = false; lastDab = 9; dabU = -1; dabV = -1; hisDone = -1;
      toldNoon = false; toldGold = false; toldSunset = false;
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
      mine.redraw([], season, 0);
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
        // The picture goes up on the wall while the last light leaves the window.
        const before = finale;
        finale += dt;
        veil.visible = finale < 1.4;
        veilLook.opacity = finale < 0.6 ? smooth(0, 0.6, finale) : 1 - smooth(0.7, 1.4, finale);
        if (before < 0.65 && finale >= 0.65) { player.set(-1.3, 0, 1.4); fire = Math.max(fire, 0.75); }
        if (finale >= 0.65) wallView();
        studio.hang(clamp((finale - 1.3) / 2.6, 0.001, 1));
        if (finale > 3.8 && !hungSound) { hungSound = true; sound.play('hang'); say('hang', true); }
        animate(dt);
        clearOverlay(kit.hud.canvas);
        kit.hud.objective('');
        if (finale >= FINALE_SECONDS) finish();
        return;
      }
      day = Math.min(1, day + dt / (closing ? 32 : dayLength));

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
        if (growth.things.length > 0 && !closing && (input.held('use') || input.held('primary'))) {
          hold += dt / HOLD_SECONDS;
          if (hold >= 1) { hold = 0; closing = true; day = Math.max(day, 0.76); }
        } else hold = 0;
      } else if (target && using) act(target);
      else if (using) hand.dab();
      if (target?.spot !== 'hook') hold = 0;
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
      if (day > 0.3 && !toldNoon) { toldNoon = true; say('noon'); }
      if (day > 0.74 && !toldGold) { toldGold = true; say('gold', true); }
      if (day > 0.93 && !toldSunset) { toldSunset = true; say('sunset', true); }
      quietIn -= dt;
      if (quietIn <= 0) say(growth.things.length === 0 && time < 90 ? 'hint' : 'quiet');

      const toward = target && (target.spot === 'canvas' || target.spot === 'paint' || target.spot === 'jar') ? camera.worldToLocal(reachTo.copy(target.at)) : null;
      hand.update(dt, clock, toward, Math.min(1, speed / 2.4), camera.aspect < 0.8 ? 0.5 : 1, kit.reducedMotion);
      animate(dt);

      // Read-outs.
      const hud = kit.hud;
      hud.objective(suggestion());
      hud.meter('day', 'Daylight', 1 - day);
      hud.counter('painted', 'Painted', String(growth.things.length));
      hud.counter('acorns', 'Acorns', String(carryAcorns));
      hud.counter('logs', 'Logs', carryLogs > 0 ? String(carryLogs) : null);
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
        parts: load.parts.map((part, i) => ({ tone: css(PIGMENTS[i].tone, 0, 1), share: part / total })).filter((part) => part.share > 0.02),
      });

      if (day >= 1) { finale = 0; closing = false; }
    },
    idle(dt: number) {
      if (over) {
        wallView();
      } else {
        // The title: the painted canvas, the valley and Bob Ross beyond it.
        if (playing) { playing = false; finale = -1; day = 0.36; studio.hang(0); demo(); }
        const t = kit.reducedMotion ? 0 : Math.sin(clock * 0.09);
        if (camera.aspect > 1.1) place(0.25 + t * 0.35, 1.72, 2.35, 0.75 + t * 0.12, 1.42, -3);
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
  briefing: 'Dab trees, clouds, a mountain and a little cabin onto your canvas. Each one appears in the valley outside the window. There are no mistakes, and at sunset your painting goes up on the wall.',
  theme: { accent: '#ffc46b', ink: '#fbf1dc', surface: '#24170d' },
  actions: { primary: 'Paint', secondary: 'Brush', use: 'Use', dash: 'Wash' },
  options: [
    { id: 'season', label: 'Hills', choices: [{ id: 'summer', label: 'Green' }, { id: 'autumn', label: 'Gold' }, { id: 'winter', label: 'White' }] },
    { id: 'day', label: 'Day', choices: [{ id: 'short', label: '5 minutes' }, { id: 'long', label: '10 minutes' }] },
  ],
  setup,
};
