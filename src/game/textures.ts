// Every surface in the game is drawn here, in code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clamp, fbmField, makeRng } from './noise';

export interface Surface { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }

export function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

export function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Fills a square canvas a pixel at a time. `paint` writes r, g, b from 0 to 1 and a height into `out`. */
function surface(kit: Kit, size: number, paint: (i: number, x: number, y: number, out: number[]) => void): Surface {
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const cctx = context(colour);
  const hctx = context(height);
  const ci = cctx.createImageData(size, size);
  const hi = hctx.createImageData(size, size);
  const out = [0, 0, 0, 0];
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      paint(i, x, y, out);
      for (let c = 0; c < 3; c += 1) {
        ci.data[i * 4 + c] = clamp(out[c], 0, 1) * 255;
        hi.data[i * 4 + c] = clamp(out[3], 0, 1) * 255;
      }
      ci.data[i * 4 + 3] = 255;
      hi.data[i * 4 + 3] = 255;
    }
  }
  cctx.putImageData(ci, 0, 0);
  hctx.putImageData(hi, 0, 0);
  return { map: finish(colour, true, true), bump: finish(height, true, false) };
}

/** Wood with the grain along u. `tone` is the plain colour. */
export function woodSurface(kit: Kit, seed: number, tone: [number, number, number], contrast: number): Surface {
  const size = 512;
  const grain = fbmField(size, 2, 18, 4, seed);
  const fine = fbmField(size, 8, 128, 2, seed + 1);
  const cloud = fbmField(size, 3, 4, 3, seed + 2);
  return surface(kit, size, (i, _x, _y, out) => {
    const ring = Math.abs(Math.sin((grain[i] * 3.4 + cloud[i] * 1.2) * Math.PI));
    const shade = 1 + (ring - 0.55) * contrast + (fine[i] - 0.5) * contrast * 0.9 + (cloud[i] - 0.5) * 0.5;
    out[0] = tone[0] * shade;
    out[1] = tone[1] * (shade * 0.94 + 0.05);
    out[2] = tone[2] * (shade * 0.86 + 0.1);
    out[3] = 0.35 + ring * 0.3 + fine[i] * 0.35;
  });
}

/** Floor boards: six across, staggered ends, dark joints. Boards run along u. */
export function boardSurface(kit: Kit, seed: number): Surface {
  const size = 1024;
  const boards = 6;
  const grain = fbmField(size, 3, 40, 4, seed);
  const cloud = fbmField(size, 4, 4, 4, seed + 4);
  const rand = makeRng(seed);
  const tones: number[] = [];
  const ends: number[] = [];
  for (let i = 0; i < boards; i += 1) { tones.push(0.9 + rand() * 0.24, 0.9 + rand() * 0.24); ends.push(rand() * size); }
  return surface(kit, size, (i, x, y, out) => {
    const across = (y / size) * boards;
    const board = Math.floor(across) % boards;
    const edge = Math.min(across - Math.floor(across), 1 - (across - Math.floor(across))) / boards * size;
    const along = Math.abs(((x - ends[board] + size * 1.5) % size) - size / 2);
    const half = ((x - ends[board] + size) % size) < size / 2 ? 0 : 1;
    const endGap = Math.min(along, size / 2 - along);
    const gap = Math.min(1, Math.min(edge / 3.2, endGap / 2.4));
    const ring = Math.abs(Math.sin((grain[i] * 6 + board * 1.7) * Math.PI));
    const shade = tones[board * 2 + half] * (0.86 + ring * 0.14 + (cloud[i] - 0.5) * 0.36) * (0.25 + gap * 0.75);
    out[0] = 0.66 * shade;
    out[1] = 0.455 * shade;
    out[2] = 0.285 * shade;
    out[3] = gap * (0.6 + ring * 0.3);
  });
}

/** Rounded field stones set in mortar. */
export function stoneSurface(kit: Kit, seed: number): Surface {
  const size = 512;
  const rand = makeRng(seed);
  const cells = 6;
  const points: Array<[number, number, number, number]> = [];
  for (let j = 0; j < cells; j += 1) for (let i = 0; i < cells; i += 1) points.push([(i + 0.5 + (rand() - 0.5) * 0.7) / cells, (j + 0.5 + (rand() - 0.5) * 0.7) / cells, 0.72 + rand() * 0.5, rand()]);
  const body = fbmField(size, 8, 8, 5, seed + 1);
  return surface(kit, size, (i, x, y, out) => {
    const u = x / size;
    const v = y / size;
    let first = 9;
    let second = 9;
    let tone = 1;
    let warm = 0;
    for (const p of points) {
      let dx = Math.abs(u - p[0]);
      let dy = Math.abs(v - p[1]);
      if (dx > 0.5) dx = 1 - dx;
      if (dy > 0.5) dy = 1 - dy;
      const d = Math.sqrt(dx * dx + dy * dy * 1.7);
      if (d < first) { second = first; first = d; tone = p[2]; warm = p[3]; } else if (d < second) second = d;
    }
    const round = clamp((second - first) * cells * 1.7, 0, 1);
    const stone = clamp(round * 4, 0, 1);
    const shade = (0.55 + body[i] * 0.9) * tone;
    out[0] = (0.42 + warm * 0.07) * shade * stone + 0.2 * (1 - stone);
    out[1] = 0.4 * shade * stone + 0.185 * (1 - stone);
    out[2] = (0.4 - warm * 0.07) * shade * stone + 0.165 * (1 - stone);
    out[3] = Math.sqrt(round) * 0.75 + body[i] * 0.25;
  });
}

/** Woven cloth. `stripe` gives the weave its pattern: 0 plain, 1 shirt check. */
export function clothSurface(kit: Kit, tone: [number, number, number], stripe: number, seed: number): Surface {
  const size = 256;
  const worn = fbmField(size, 5, 5, 4, seed);
  return surface(kit, size, (i, x, y, out) => {
    const weave = ((x >> 1) + (y >> 1)) % 2 === 0 ? 1 : 0.86;
    const line = stripe > 0 && (x % 32 < 3 || y % 32 < 3) ? 1 - stripe * 0.2 : 1;
    const shade = weave * line * (0.8 + worn[i] * 0.4);
    out[0] = tone[0] * shade;
    out[1] = tone[1] * shade;
    out[2] = tone[2] * shade;
    out[3] = weave * (0.5 + worn[i] * 0.5);
  });
}

/** An oval braided rug: rings of coloured cord. */
export function rugSurface(kit: Kit, seed: number): Surface {
  const size = 512;
  const worn = fbmField(size, 6, 6, 4, seed);
  const cords: Array<[number, number, number]> = [[0.52, 0.17, 0.13], [0.72, 0.6, 0.42], [0.16, 0.27, 0.32], [0.62, 0.36, 0.16], [0.7, 0.58, 0.42], [0.22, 0.3, 0.2]];
  return surface(kit, size, (i, x, y, out) => {
    const dx = (x / size - 0.5) * 2;
    const dy = (y / size - 0.5) * 2;
    const r = Math.sqrt(dx * dx + dy * dy) * 15;
    const ring = Math.floor(r);
    const angle = Math.atan2(dy, dx);
    const braid = 0.72 + 0.28 * Math.sin(angle * (ring + 1) * 5 + ring * 2.1);
    const edge = Math.sin((r - ring) * Math.PI);
    const cord = cords[(ring * 5 + Math.floor(ring / 3)) % cords.length];
    const shade = (0.45 + edge * 0.6) * braid * (0.75 + worn[i] * 0.5);
    out[0] = cord[0] * shade;
    out[1] = cord[1] * shade;
    out[2] = cord[2] * shade;
    out[3] = edge * braid;
  });
}

/** Meadow ground, close to white so the vertex colours of the land show through. */
export function groundSurface(kit: Kit, seed: number): Surface {
  const size = 512;
  const body = fbmField(size, 6, 6, 5, seed);
  const blades = fbmField(size, 90, 24, 2, seed + 3);
  return surface(kit, size, (i, _x, _y, out) => {
    const shade = 0.77 + body[i] * 0.24 + (blades[i] - 0.5) * 0.3;
    out[0] = shade * 1.02;
    out[1] = shade;
    out[2] = shade * 0.92;
    out[3] = body[i] * 0.5 + blades[i] * 0.5;
  });
}

/** Strokes of thick paint, used as relief on foliage, mountains and both canvases. */
export function strokeSurface(kit: Kit, seed: number, angle: number): Surface {
  const size = 512;
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const cctx = context(colour);
  const hctx = context(height);
  cctx.fillStyle = '#d8d8d8';
  cctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#777';
  hctx.fillRect(0, 0, size, size);
  const rand = makeRng(seed);
  for (let s = 0; s < 900; s += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const a = angle + (rand() - 0.5) * 1.1;
    const length = 14 + rand() * 44;
    const width = 3 + rand() * 9;
    const tone = Math.floor(168 + rand() * 87);
    const level = Math.floor(70 + rand() * 160);
    for (let oy = -size; oy <= size; oy += size) {
      for (let ox = -size; ox <= size; ox += size) {
        if (x + ox < -60 || x + ox > size + 60 || y + oy < -60 || y + oy > size + 60) continue;
        for (let hair = 0; hair < 4; hair += 1) {
          const off = (hair - 1.5) * width * 0.26;
          const px = x + ox - Math.sin(a) * off;
          const py = y + oy + Math.cos(a) * off;
          const drop = hair % 2 === 0 ? 0 : 26;
          cctx.strokeStyle = `rgba(${tone - drop}, ${tone - drop}, ${tone - drop}, 0.5)`;
          hctx.strokeStyle = `rgba(${level - drop}, ${level - drop}, ${level - drop}, 0.75)`;
          for (const c of [cctx, hctx]) {
            c.lineWidth = width * 0.3;
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(px, py);
            c.lineTo(px + Math.cos(a) * length, py + Math.sin(a) * length);
            c.stroke();
          }
        }
      }
    }
  }
  return { map: finish(colour, true, true), bump: finish(height, true, false) };
}

/** Neutral mottled relief for metal, ceramic, leather and fur. */
export function grainSurface(kit: Kit, seed: number, periodX: number, periodY: number, contrast = 0.42): Surface {
  const size = 256;
  const body = fbmField(size, periodX, periodY, 4, seed);
  return surface(kit, size, (i, _x, _y, out) => {
    const shade = 0.93 - contrast * 0.5 + body[i] * contrast;
    out[0] = shade;
    out[1] = shade;
    out[2] = shade;
    out[3] = body[i];
  });
}

/** A tuft of meadow grass on a clear background, pale so it can be tinted. */
export function grassTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const rand = makeRng(seed);
  for (let i = 0; i < 46; i += 1) {
    const x = 20 + rand() * (size - 40);
    const lean = (rand() - 0.5) * 100;
    const height = size * (0.3 + rand() * 0.62);
    const width = 2.5 + rand() * 3.5;
    const tone = Math.floor(140 + rand() * 115);
    ctx.fillStyle = `rgb(${tone}, ${tone}, ${Math.floor(tone * 0.86)})`;
    ctx.beginPath();
    ctx.moveTo(x - width, size);
    ctx.quadraticCurveTo(x - width * 0.5 + lean * 0.25, size - height * 0.6, x + lean, size - height);
    ctx.quadraticCurveTo(x + width * 0.5 + lean * 0.25, size - height * 0.6, x + width, size);
    ctx.closePath();
    ctx.fill();
  }
  return finish(canvas, false, true);
}

/** Soft round glow, white to clear. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.5)');
  gradient.addColorStop(0.65, 'rgba(255, 255, 255, 0.12)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas, false, true);
}

/** A cloud dabbed with a round brush: shaded below, bright above. */
export function cloudTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = kit.canvas2d(w, h);
  const ctx = context(canvas);
  const rand = makeRng(seed);
  const crown: Array<[number, number, number]> = [];
  for (let i = 0; i < 46; i += 1) {
    const t = rand() * 2 - 1;
    const lift = Math.sqrt(Math.max(0, 1 - t * t)) * (0.55 + rand() * 0.45);
    const r = 16 + (1 - Math.abs(t)) * 34 * (0.5 + rand() * 0.7);
    crown.push([w / 2 + t * (w * 0.38), h * 0.74 - lift * h * 0.42 * rand(), r]);
  }
  const puff = (x: number, y: number, r: number, colour: string, alpha: number) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${colour}, ${alpha})`);
    g.addColorStop(0.55, `rgba(${colour}, ${alpha * 0.62})`);
    g.addColorStop(1, `rgba(${colour}, 0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  for (const [x, y, r] of crown) puff(x, y + 7, r * 1.18, '176, 184, 205', 0.62);
  for (const [x, y, r] of crown) puff(x + r * 0.1, y - r * 0.18, r * 0.9, '232, 234, 242', 0.62);
  for (const [x, y, r] of crown) puff(x + r * 0.22, y - r * 0.42, r * 0.55, '255, 255, 255', 0.85);
  // A wide soft base, brushed out sideways.
  ctx.globalCompositeOperation = 'destination-out';
  const fade = ctx.createLinearGradient(0, h * 0.7, 0, h * 0.94);
  fade.addColorStop(0, 'rgba(0, 0, 0, 0)');
  fade.addColorStop(1, 'rgba(0, 0, 0, 1)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, h * 0.7, w, h * 0.3);
  ctx.globalCompositeOperation = 'source-over';
  return finish(canvas, false, true);
}

/** A flame tongue: wide at the base, pointed at the tip. */
export function flameTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const tones = ['255, 90, 20', '255, 130, 35', '255, 175, 70', '255, 215, 130', '255, 244, 205'];
  for (let layer = 0; layer < 5; layer += 1) {
    const t = layer / 4;
    const width = size * (0.34 - t * 0.21);
    const tip = size * (0.08 + t * 0.36);
    ctx.fillStyle = `rgba(${tones[layer]}, ${0.3 + t * 0.2})`;
    ctx.beginPath();
    ctx.moveTo(size / 2, tip);
    ctx.bezierCurveTo(size / 2 + width * 0.4, size * 0.42, size / 2 + width, size * 0.6, size / 2 + width * 0.7, size * 0.86);
    ctx.quadraticCurveTo(size / 2, size * 1.0, size / 2 - width * 0.7, size * 0.86);
    ctx.bezierCurveTo(size / 2 - width, size * 0.6, size / 2 - width * 0.4, size * 0.42, size / 2, tip);
    ctx.fill();
  }
  return finish(canvas, false, true);
}
