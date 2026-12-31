// The shape of the valley and how a spot on the canvas becomes a spot in it.
// Nothing here draws: the valley, the painting and the player's feet all ask
// this file where the ground is.
import { clamp, fbm2, makeRng, mix, noise2, smooth } from './noise';

export type SeasonId = 'summer' | 'autumn' | 'winter';

export interface Season {
  grass: [number, number, number];
  dry: [number, number, number];
  far: [number, number, number];
  tree: string;
  leafy: string;
  snow: number;
}

/** Colours are linear light, 0 to 1. */
export const SEASONS: Record<SeasonId, Season> = {
  summer: { grass: [0.13, 0.22, 0.045], dry: [0.3, 0.28, 0.085], far: [0.09, 0.17, 0.09], tree: '#2f6238', leafy: '#6f9438', snow: 0 },
  autumn: { grass: [0.26, 0.2, 0.05], dry: [0.42, 0.26, 0.075], far: [0.2, 0.15, 0.08], tree: '#35593a', leafy: '#d0762a', snow: 0 },
  winter: { grass: [0.62, 0.68, 0.76], dry: [0.72, 0.75, 0.8], far: [0.5, 0.57, 0.68], tree: '#3d6350', leafy: '#a88a63', snow: 1 },
};

export const seasonOf = (id: string): SeasonId => (id === 'autumn' ? 'autumn' : id === 'winter' ? 'winter' : 'summer');

export const LAKE_Y = -9.3;
/** The landing stage at the lake: a deck the player can walk out on. */
export const JETTY = { x: 4, half: 0.95, near: -73.5, far: -97, y: -8.5 };

// Height of the land against distance north of the cabin.
const PROFILE: Array<[number, number]> = [
  [-140, 26], [-60, 9], [-22, 0.6], [-10, -0.55], [8, -0.6], [18, -2.3], [34, -4.2], [56, -6.0], [82, -8.2], [98, -9.9], [120, -13], [172, -13],
  [190, -9], [214, -4.5], [260, 1.5], [330, 9], [430, 18], [640, 26],
];

function profile(d: number): number {
  const last = PROFILE.length - 1;
  if (d <= PROFILE[0][0]) return PROFILE[0][1];
  if (d >= PROFILE[last][0]) return PROFILE[last][1];
  let i = 0;
  while (d > PROFILE[i + 1][0]) i += 1;
  const [x1, y1] = PROFILE[i];
  const [x2, y2] = PROFILE[i + 1];
  const [x0, y0] = PROFILE[Math.max(0, i - 1)];
  const [x3, y3] = PROFILE[Math.min(last, i + 2)];
  const span = x2 - x1;
  const m1 = i === 0 ? (y2 - y1) / span : (y2 - y0) / (x2 - x0);
  const m2 = i + 1 === last ? (y2 - y1) / span : (y3 - y1) / (x3 - x1);
  const t = (d - x1) / span;
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * y1 + (t3 - 2 * t2 + t) * span * m1 + (-2 * t3 + 3 * t2) * y2 + (t3 - t2) * span * m2;
}

/** Height of the ground. The cabin floor is 0. */
export function heightAt(x: number, z: number): number {
  const away = Math.hypot(x, z);
  const bend = smooth(30, 90, -z) * ((fbm2(x * 0.014 + 5, 3.3, 2) - 0.5) * 34 + (x * x) / 900);
  let y = profile(-z + bend);
  y += smooth(70, 330, Math.abs(x)) * 46 * smooth(-60, 40, -z);
  y += (fbm2(x * 0.05 + 40, z * 0.05 + 11, 3) - 0.5) * 2.4 * smooth(11, 46, away) * (1 - smooth(130, 170, -z) * 0.4);
  y += (fbm2(x * 0.011 + 9, z * 0.011 + 31, 4) - 0.5) * 34 * smooth(185, 330, away);
  return y;
}

/** 0 on the meadow, 1 on the trodden path from the cabin steps to the landing stage. */
export function pathAt(x: number, z: number): number {
  if (z > -6 || z < JETTY.near) return 0;
  const t = smooth(-6, JETTY.near + 2, z);
  const line = mix(8.2, JETTY.x, t) + Math.sin(z * 0.09) * 3.2 * Math.sin(Math.PI * t);
  return 1 - smooth(0.5, 1.5, Math.abs(x - line) + (noise2(x * 1.3, z * 1.3) - 0.5) * 0.6);
}

// ---- the canvas is a window: the same view the player has of the valley -----

/** Where the picture is seen from, and how much of the view it holds (in slopes from the eye). */
export const EYE = { x: 0, y: 1.6, z: 0 };
export const VIEW = { left: -0.4575, right: 0.4575, low: -0.25, high: 0.36 };
/** Pixels, or any other unit, per slope: multiply by the picture's width. */
export const PER_SLOPE = 1 / (VIEW.right - VIEW.left);

export type Kind = 'tree' | 'cloud' | 'mountain' | 'cabin' | 'flowers' | 'glow';
export const KINDS: Kind[] = ['tree', 'cloud', 'mountain', 'cabin', 'flowers', 'glow'];

export interface Place {
  x: number; y: number; z: number;
  /** Height of the thing in metres. */
  size: number;
  /** How far north it stands. */
  depth: number;
  /** Where its foot (or, in the sky, its middle) lies in the picture, 0 to 1, v upward. */
  u: number; v: number;
}

export const seedOf = (kind: Kind, u: number, v: number): number => (KINDS.indexOf(kind) + 1) * 7919 + Math.round(u * 4093) * 131 + Math.round(v * 4093);

const lookV = (y: number, depth: number): number => ((y - EYE.y) / depth - VIEW.low) / (VIEW.high - VIEW.low);

/** Where the ground is met by the view through a spot of the canvas. Water is skipped to the bank behind it. */
function meet(su: number, sv: number, fallback: number): number {
  for (let d = 15; d < 330; d += d < 60 ? 0.75 : 2) {
    const y = heightAt(su * d, -d);
    if (EYE.y + sv * d <= y && y > LAKE_Y + 0.25) return d;
  }
  return fallback;
}

export function placeThing(kind: Kind, u: number, v: number): Place {
  const rand = makeRng(seedOf(kind, u, v));
  const su = mix(VIEW.left, VIEW.right, u);
  const sv = mix(VIEW.low, VIEW.high, v);
  if (kind === 'cloud') {
    const slope = Math.max(0.05, sv);
    const depth = 380 + rand() * 50;
    return { x: su * depth, y: EYE.y + slope * depth, z: -depth, size: 30 + rand() * 22, depth, u, v: (slope - VIEW.low) / (VIEW.high - VIEW.low) };
  }
  if (kind === 'mountain') {
    const depth = 500 + rand() * 60;
    const slope = clamp(sv, 0.09, 0.28);
    return { x: su * depth, y: -4, z: -depth, size: slope * depth + 5.6, depth, u, v: lookV(-4, depth) };
  }
  if (kind === 'glow') {
    const slope = Math.max(0.03, sv < 0 ? -sv * 1.4 : sv);
    return { x: su, y: slope, z: -1, size: 0.2 + rand() * 0.12, depth: 999, u, v: (slope - VIEW.low) / (VIEW.high - VIEW.low) };
  }
  let depth = meet(su, Math.min(sv, kind === 'tree' ? sv : -0.045), 0);
  let size = kind === 'tree' ? 5.2 + rand() * 3.6 : kind === 'cabin' ? 3.4 : 1;
  if (depth === 0) {
    // Dabbed up in the sky: a tall tree close by, whose tip reaches the dab.
    depth = kind === 'tree' ? 30 + rand() * 26 : 74;
    while (heightAt(su * depth, -depth) < LAKE_Y + 0.4) depth -= 2;
    if (kind === 'tree') size = clamp(EYE.y + sv * depth - heightAt(su * depth, -depth), 6, 19);
  } else {
    // Far things are a little larger than life, or the far bank would hold nothing one could see.
    size *= 1 + Math.max(0, depth - 40) / 130;
  }
  const x = su * depth;
  const y = heightAt(x, -depth);
  return { x, y, z: -depth, size, depth, u, v: lookV(y, depth) };
}

/** Where something planted by hand at (x, z) stands, and where that is in the picture. */
export function standAt(x: number, z: number, size: number): Place {
  const depth = Math.max(1, -z);
  const y = heightAt(x, z);
  return { x, y, z, size, depth, u: (x / depth - VIEW.left) / (VIEW.right - VIEW.left), v: lookV(y, depth) };
}

/** Whether a place can be seen on the canvas. What stands too near the cabin, or off to a side, cannot. */
export const inPicture = (place: Place): boolean => place.depth > 13 && place.u > 0.01 && place.u < 0.99 && place.v > -0.06;
