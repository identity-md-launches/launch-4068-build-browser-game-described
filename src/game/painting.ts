// The picture on a canvas. The bare valley is brushed in pale at the start; each
// thing is then painted at the place the valley holds it, far things first.
// The player's canvas, Bob Ross's own and the ones on the wall are all made here.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { css } from './colours';
import { heightAt, inPicture, KINDS, LAKE_Y, EYE, pathAt, PER_SLOPE, placeThing, standAt, SEASONS, seedOf, VIEW, type Kind, type Place, type SeasonId } from './land';
import { clamp, makeRng, mix, noise2 } from './noise';
import { context, finish } from './textures';

export interface Thing {
  kind: Kind;
  tone: THREE.Color;
  place: Place;
  /** Where the brush touched. A dab on the water grows on the bank behind it, so this can differ from the place. */
  dab: { u: number; v: number };
  seed: number;
  /** 1 when first dabbed; a second coat makes it a little bigger. */
  coat: number;
  leafy: boolean;
  /** 1 for what is painted. Something planted by hand starts small and grows to 1 over the day. */
  grown: number;
  planted: boolean;
  /** Painted with a petal colour: butterflies visit it by day and fireflies after sunset. */
  petal: boolean;
}

export function makeThing(kind: Kind, u: number, v: number, tone: THREE.Color, leafy: boolean): Thing {
  return { kind, tone: tone.clone(), place: placeThing(kind, u, v), dab: { u, v }, seed: seedOf(kind, u, v), coat: 1, leafy, grown: 1, planted: false, petal: false };
}

/** An acorn the player has put in the ground. */
export function plantOak(x: number, z: number, tone: THREE.Color): Thing {
  const seed = seedOf('tree', x * 0.1, z * 0.1) & 0xffffff;
  const place = standAt(x, z, (5.8 + (seed % 5) * 0.4) * (1 + Math.max(0, -z - 40) / 160));
  return { kind: 'tree', tone: tone.clone(), place, dab: { u: place.u, v: place.v }, seed, coat: 1, leafy: true, grown: 0.16, planted: true, petal: false };
}

/** Warm paint makes a leafy tree, cool paint an evergreen. */
export function isLeafy(tone: THREE.Color): boolean {
  return tone.r > tone.g * 0.92;
}

const WIDTH = 1024;
const HEIGHT = 683;

const toCss = (r: number, g: number, b: number, a: number): string => css(new THREE.Color(r, g, b), 0, a);

/** The empty valley of one season as a small picture, clear where the sky is. */
function groundPicture(kit: Kit, season: SeasonId): HTMLCanvasElement {
  const w = 256;
  const h = 171;
  const canvas = kit.canvas2d(w, h);
  const ctx = context(canvas);
  const image = ctx.createImageData(w, h);
  const s = SEASONS[season];
  for (let i = 0; i < w; i += 1) {
    const su = mix(VIEW.left, VIEW.right, (i + 0.5) / w);
    let reach = h; // the highest row painted so far in this column, counted from the top
    for (let d = 14; d < 620 && reach > 0; d *= 1.012) {
      const x = su * d;
      const land = heightAt(x, -d);
      const water = land < LAKE_Y;
      const y = Math.max(land, LAKE_Y);
      const slope = (y - EYE.y) / d;
      const row = Math.round((1 - (slope - VIEW.low) / (VIEW.high - VIEW.low)) * h);
      if (row >= reach) continue;
      const haze = 1 - Math.exp(-Math.pow(d * 0.0026, 1.5));
      const dry = clamp(noise2(x * 0.06, d * 0.06) * 1.5 - 0.35, 0, 1);
      const far = clamp((d - 90) / 180, 0, 1);
      const path = pathAt(x, -d);
      const tint = [0, 1, 2].map((c) => {
        let value = mix(mix(s.grass[c], s.dry[c], dry), s.far[c], far);
        value = mix(value, [0.36, 0.27, 0.16][c], path * 0.8);
        if (water) value = [0.2, 0.33, 0.45][c] * (0.8 + noise2(x * 0.03, d * 0.3) * 0.5);
        return mix(value, [0.62, 0.72, 0.84][c], haze);
      });
      const tone = new THREE.Color(tint[0], tint[1], tint[2]).convertLinearToSRGB();
      for (let j = Math.max(0, row); j < reach; j += 1) {
        const o = (j * w + i) * 4;
        image.data[o] = tone.r * 255;
        image.data[o + 1] = tone.g * 255;
        image.data[o + 2] = tone.b * 255;
        image.data[o + 3] = 255;
      }
      reach = Math.max(0, row);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

export class Painting {
  readonly texture: THREE.CanvasTexture;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly base: HTMLCanvasElement;
  private readonly sky: HTMLCanvasElement;
  private readonly land: HTMLCanvasElement;
  private season: SeasonId | '' = '';
  private readonly px: number;
  private readonly w: number;
  private readonly h: number;

  constructor(private readonly kit: Kit, scale: number) {
    this.w = Math.round(WIDTH * scale);
    this.h = Math.round(HEIGHT * scale);
    this.px = this.w * PER_SLOPE;
    this.canvas = kit.canvas2d(this.w, this.h);
    this.ctx = context(this.canvas);
    this.base = kit.canvas2d(this.w, this.h);
    this.sky = kit.canvas2d(this.w, this.h);
    this.land = kit.canvas2d(this.w, this.h);
    this.texture = finish(this.canvas, false, true);
  }

  /** Brush in the bare valley: a soft sky, then the land in short level strokes. */
  private prepare(season: SeasonId): void {
    if (this.season === season) return;
    this.season = season;
    const { w, h } = this;
    const ground = groundPicture(this.kit, season);
    const rand = makeRng(77);
    const sky = context(this.sky);
    const gradient = sky.createLinearGradient(0, 0, 0, h * 0.68);
    const top = season === 'winter' ? '#8fb0d0' : season === 'autumn' ? '#7fa8c6' : '#6fa4d2';
    gradient.addColorStop(0, top);
    gradient.addColorStop(0.6, '#bcd6e4');
    gradient.addColorStop(1, season === 'autumn' ? '#f6e2bd' : '#f4ead2');
    sky.fillStyle = gradient;
    sky.fillRect(0, 0, w, h);
    // Criss-cross strokes, the way a sky is brushed in.
    for (let i = 0; i < 420; i += 1) {
      const x = rand() * w;
      const y = rand() * h * 0.66;
      const a = (rand() < 0.5 ? 0.5 : -0.5) + (rand() - 0.5) * 0.5;
      const length = (30 + rand() * 60) * (w / WIDTH);
      sky.strokeStyle = rand() < 0.5 ? 'rgba(255, 255, 255, 0.07)' : 'rgba(70, 120, 170, 0.055)';
      sky.lineWidth = (8 + rand() * 18) * (w / WIDTH);
      sky.lineCap = 'round';
      sky.beginPath();
      sky.moveTo(x, y);
      sky.lineTo(x + Math.cos(a) * length, y + Math.sin(a) * length);
      sky.stroke();
    }
    const land = context(this.land);
    land.clearRect(0, 0, w, h);
    land.drawImage(ground, 0, 0, w, h);
    const small = context(ground).getImageData(0, 0, ground.width, ground.height);
    for (let i = 0; i < 5200; i += 1) {
      const u = rand();
      const v = 0.5 + rand() * 0.5;
      const gx = Math.min(ground.width - 1, Math.floor(u * ground.width));
      const gy = Math.min(ground.height - 1, Math.floor(v * ground.height));
      const o = (gy * ground.width + gx) * 4;
      if (small.data[o + 3] === 0) continue;
      const near = clamp((v - 0.6) / 0.4, 0, 1);
      const shade = 0.84 + rand() * 0.34;
      const length = (5 + rand() * 12 + near * 26) * (w / WIDTH);
      const wet = small.data[o + 2] > small.data[o] * 1.25 && v > 0.62 && v < 0.86;
      land.strokeStyle = `rgba(${Math.min(255, Math.round(small.data[o] * shade))}, ${Math.min(255, Math.round(small.data[o + 1] * shade))}, ${Math.min(255, Math.round(small.data[o + 2] * shade))}, 0.6)`;
      land.lineWidth = (1 + near * 3.4 + rand() * 1.6) * (w / WIDTH);
      land.lineCap = 'round';
      land.beginPath();
      land.moveTo(u * w - length / 2, v * h);
      land.lineTo(u * w + length / 2, v * h + (wet ? 0 : (rand() - 0.6) * length * 0.35));
      land.stroke();
    }
  }

  /** Paint the whole picture again. `depth` 0 is a pale first wash, 1 is the finished ground. */
  redraw(things: Thing[], season: SeasonId, depth: number): void {
    this.prepare(season);
    const { ctx, w, h } = this;
    ctx.globalAlpha = 1;
    ctx.drawImage(this.sky, 0, 0);
    const pale = 0.5 * (1 - clamp(depth, 0, 1));
    ctx.fillStyle = `rgba(246, 240, 226, ${pale})`;
    ctx.fillRect(0, 0, w, h);
    const sorted = things.filter((t) => t.kind === 'glow' || inPicture(t.place) || !t.planted).sort((a, b) => b.place.depth - a.place.depth);
    for (const t of sorted) if (t.kind === 'glow') this.glow(t);
    for (const t of sorted) if (t.kind === 'mountain') this.mountain(t);
    for (const t of sorted) if (t.kind === 'cloud') this.cloud(t);
    ctx.drawImage(this.land, 0, 0);
    if (pale > 0.01) {
      // The pale wash again, on the land only.
      const base = context(this.base);
      base.globalCompositeOperation = 'copy';
      base.drawImage(this.land, 0, 0);
      base.globalCompositeOperation = 'source-in';
      base.fillStyle = `rgba(246, 240, 226, ${pale})`;
      base.fillRect(0, 0, w, h);
      ctx.drawImage(this.base, 0, 0);
    }
    for (const t of sorted) if (t.place.depth > 170 && t.place.depth < 360) this.reflection(t);
    for (const t of sorted) {
      if (t.kind === 'tree') { if (t.leafy) this.leafy(t); else this.evergreen(t); }
      else if (t.kind === 'cabin') this.cabin(t);
      else if (t.kind === 'flowers') this.flowers(t);
      if (t.petal) this.flecks(t);
    }
    this.texture.needsUpdate = true;
  }

  private at(t: Thing): { x: number; y: number; s: number } {
    return { x: t.place.u * this.w, y: (1 - t.place.v) * this.h, s: ((t.place.size * t.coat * t.grown) / t.place.depth) * this.px };
  }

  /** Flecks of light round anything painted with a petal colour. */
  private flecks(t: Thing): void {
    const { ctx } = this;
    const { x, y, s } = this.at(t);
    const rand = makeRng(t.seed + 4);
    const reach = Math.max(12 * (this.w / WIDTH), Math.min(s * 0.45, 70 * (this.w / WIDTH)));
    for (let i = 0; i < 9; i += 1) {
      const px = x + (rand() - 0.5) * reach * 2;
      const py = y - rand() * Math.max(reach, s * 0.8);
      const r = (1.4 + rand() * 1.6) * (this.w / WIDTH);
      ctx.fillStyle = 'rgba(255, 244, 196, 0.3)';
      ctx.beginPath();
      ctx.arc(px, py, r * 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 250, 226, 0.95)';
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private glow(t: Thing): void {
    const { ctx } = this;
    const { x, y } = this.at(t);
    const r = t.place.size * t.coat * this.px * 1.5;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, css(t.tone, 0.2, 0.8));
    g.addColorStop(0.45, css(t.tone, 0.15, 0.42));
    g.addColorStop(1, css(t.tone, 0.15, 0));
    ctx.save();
    ctx.translate(0, y * 0.45);
    ctx.scale(1, 0.55);
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }

  private mountain(t: Thing): void {
    const { ctx } = this;
    const { x, y, s } = this.at(t);
    const rand = makeRng(t.seed);
    const half = s * (1.05 + rand() * 0.35);
    const tip = x + (rand() - 0.5) * s * 0.2;
    const left: Array<[number, number]> = [];
    const right: Array<[number, number]> = [];
    const steps = 9;
    for (let i = 0; i <= steps; i += 1) {
      const f = i / steps;
      const jag = i === 0 ? 0 : (rand() - 0.5) * s * 0.09;
      const jag2 = i === 0 ? 0 : (rand() - 0.5) * s * 0.09;
      left.push([mix(tip, x - half, Math.pow(f, 0.86)) + jag, y - s + s * f + jag * 0.4]);
      right.push([mix(tip, x + half, Math.pow(f, 0.86)) + jag2, y - s + s * f + jag2 * 0.4]);
    }
    const fade = ctx.createLinearGradient(0, y - s, 0, y);
    fade.addColorStop(0, css(t.tone, -0.42, 1));
    fade.addColorStop(0.55, css(t.tone, -0.12, 0.95));
    fade.addColorStop(1, css(t.tone, 0.62, 0.35));
    ctx.fillStyle = fade;
    ctx.beginPath();
    left.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
    for (let i = steps; i >= 0; i -= 1) ctx.lineTo(right[i][0], right[i][1]);
    ctx.closePath();
    ctx.fill();
    // Snow laid on with the knife: broken slabs down the light side, blue ones in the shade.
    ctx.save();
    ctx.clip();
    for (let i = 0; i < 130; i += 1) {
      const f = Math.pow(rand(), 1.2) * 0.8;
      const sun = rand() < 0.62;
      const spread = half * Math.pow(f, 0.86);
      const px = tip + (sun ? rand() * spread * 0.92 : -rand() * spread * 0.85);
      const py = y - s + s * f;
      const length = s * (0.05 + rand() * 0.13) * (1.1 - f * 0.5);
      const lean = sun ? 0.8 + rand() * 0.35 : 2.0 + rand() * 0.4;
      ctx.strokeStyle = sun ? css(t.tone, 0.9 - f * 0.3, 0.66 - f * 0.45) : css(t.tone, 0.34, 0.42 - f * 0.3);
      ctx.lineWidth = s * (0.006 + rand() * 0.022);
      ctx.lineCap = 'butt';
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(lean) * length, py + Math.sin(lean) * length);
      ctx.stroke();
    }
    ctx.restore();
  }

  private cloud(t: Thing): void {
    const { ctx } = this;
    const { x, y, s } = this.at(t);
    const rand = makeRng(t.seed);
    const half = s * 1.35;
    const puff = (px: number, py: number, r: number, shade: number, alpha: number) => {
      const g = ctx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, css(t.tone, shade, alpha));
      g.addColorStop(0.6, css(t.tone, shade, alpha * 0.5));
      g.addColorStop(1, css(t.tone, shade, 0));
      ctx.fillStyle = g;
      ctx.fillRect(px - r, py - r, r * 2, r * 2);
    };
    const dabs: Array<[number, number, number]> = [];
    for (let i = 0; i < 15; i += 1) {
      const f = rand() * 2 - 1;
      dabs.push([x + f * half, y - Math.sqrt(1 - f * f) * s * 0.55 * rand(), s * (0.2 + (1 - Math.abs(f)) * 0.32)]);
    }
    for (const [px, py, r] of dabs) puff(px, py + r * 0.3, r * 1.15, -0.14, 0.42);
    for (const [px, py, r] of dabs) puff(px, py, r, 0.38, 0.6);
    for (const [px, py, r] of dabs) puff(px + r * 0.25, py - r * 0.35, r * 0.6, 0.86, 0.8);
  }

  private reflection(t: Thing): void {
    const { ctx } = this;
    const { x, s } = this.at(t);
    const shore = (1 - ((LAKE_Y - EYE.y) / 186 - VIEW.low) / (VIEW.high - VIEW.low)) * this.h;
    // Short level strokes that thin out as they come toward the near bank.
    const rand = makeRng(t.seed + 9);
    for (let i = 0; i < 9; i += 1) {
      const f = i / 9;
      const half = s * (0.16 - f * 0.08) * (0.7 + rand() * 0.6);
      ctx.strokeStyle = css(t.tone, -0.1, 0.34 * (1 - f));
      ctx.lineWidth = Math.max(1, s * 0.05);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - half + (rand() - 0.5) * s * 0.06, shore + f * s * 0.7);
      ctx.lineTo(x + half, shore + f * s * 0.7);
      ctx.stroke();
    }
  }

  private evergreen(t: Thing): void {
    const { ctx } = this;
    const { x, y, s } = this.at(t);
    const rand = makeRng(t.seed);
    const spread = s * (0.2 + rand() * 0.05);
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(58, 40, 28, 0.95)';
    ctx.lineWidth = Math.max(1, s * 0.035);
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.02);
    ctx.lineTo(x, y - s * 0.9);
    ctx.stroke();
    ctx.fillStyle = css(t.tone, -0.6, 0.35);
    ctx.beginPath();
    ctx.ellipse(x, y, spread * 1.1, s * 0.035, 0, 0, Math.PI * 2);
    ctx.fill();
    const rows = Math.round(clamp(s / 9, 6, 15));
    for (let pass = 0; pass < 2; pass += 1) {
      for (let i = 0; i < rows; i += 1) {
        const f = (i + 0.4) / rows;
        const wide = spread * (0.06 + Math.pow(f, 0.9)) * (0.85 + rand() * 0.3);
        const py = y - s + s * 0.9 * f;
        for (let side = -1; side <= 1; side += 2) {
          const strokes = 2 + Math.floor(f * 3);
          for (let k = 0; k < strokes; k += 1) {
            if (pass === 1 && rand() < (side > 0 ? 0.25 : 0.62)) continue;
            const reach = wide * ((k + 1) / strokes);
            ctx.strokeStyle = pass === 0 ? css(t.tone, -0.5 + rand() * 0.16, 0.95) : css(t.tone, side > 0 ? 0.12 + rand() * 0.22 : -0.08, 0.85);
            ctx.lineWidth = Math.max(0.9, (s / rows) * (pass === 0 ? 0.62 : 0.3));
            const from = x + side * reach * (pass === 0 ? 0.1 : 0.4);
            ctx.beginPath();
            ctx.moveTo(from, py - (pass === 1 ? s * 0.012 : 0));
            ctx.quadraticCurveTo(x + side * reach * 0.7, py + s * 0.004, x + side * reach, py + s * (0.03 + rand() * 0.035));
            ctx.stroke();
          }
        }
      }
    }
  }

  private leafy(t: Thing): void {
    const { ctx } = this;
    const { x, y, s } = this.at(t);
    const rand = makeRng(t.seed);
    ctx.strokeStyle = 'rgba(84, 62, 46, 0.95)';
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i += 1) {
      ctx.lineWidth = Math.max(0.9, s * (i === 0 ? 0.05 : 0.02));
      ctx.beginPath();
      ctx.moveTo(x, y - (i === 0 ? -s * 0.02 : s * 0.25));
      ctx.lineTo(x + (i === 0 ? 0 : (i - 2) * s * 0.17), y - s * (i === 0 ? 0.5 : 0.62));
      ctx.stroke();
    }
    ctx.fillStyle = css(t.tone, -0.6, 0.32);
    ctx.beginPath();
    ctx.ellipse(x, y, s * 0.26, s * 0.035, 0, 0, Math.PI * 2);
    ctx.fill();
    const dabs = Math.round(clamp(s * 0.5, 16, 46));
    for (let pass = 0; pass < 3; pass += 1) {
      for (let i = 0; i < dabs; i += 1) {
        const a = rand() * Math.PI * 2;
        const r = Math.sqrt(rand()) * (1 - pass * 0.12);
        const px = x + Math.cos(a) * r * s * 0.29 + pass * s * 0.02;
        const py = y - s * 0.64 + Math.sin(a) * r * s * 0.33 - pass * s * 0.03;
        ctx.fillStyle = css(t.tone, [-0.42, -0.06, 0.32][pass] + (rand() - 0.5) * 0.2, [0.9, 0.85, 0.8][pass]);
        ctx.beginPath();
        ctx.ellipse(px, py, s * [0.075, 0.05, 0.03][pass], s * [0.05, 0.034, 0.02][pass], rand() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  private cabin(t: Thing): void {
    const { ctx } = this;
    const { x, y } = this.at(t);
    const s = Math.max(20 * (this.w / WIDTH), this.at(t).s);
    const w = s * 1.5;
    const wall = s * 0.55;
    const rand = makeRng(t.seed);
    ctx.fillStyle = 'rgba(30, 30, 24, 0.3)';
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.72, s * 0.08, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = css(t.tone, -0.12, 1);
    ctx.fillRect(x - w / 2, y - wall, w, wall);
    for (let i = 0; i < 6; i += 1) {
      ctx.strokeStyle = css(t.tone, i % 2 === 0 ? 0.26 : -0.42, 0.75);
      ctx.lineWidth = Math.max(0.8, wall * 0.07);
      ctx.beginPath();
      ctx.moveTo(x - w * 0.53, y - wall * ((i + 0.5) / 6));
      ctx.lineTo(x + w * 0.53, y - wall * ((i + 0.5) / 6) + (rand() - 0.5) * 1.2);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(105, 98, 92, 1)';
    ctx.fillRect(x + w * 0.22, y - s * 1.12, w * 0.12, s * 0.5);
    ctx.fillStyle = css(t.tone, -0.62, 1);
    ctx.beginPath();
    ctx.moveTo(x - w * 0.62, y - wall * 0.95);
    ctx.lineTo(x - w * 0.42, y - s);
    ctx.lineTo(x + w * 0.42, y - s);
    ctx.lineTo(x + w * 0.62, y - wall * 0.95);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = css(t.tone, 0.55, 0.7);
    ctx.lineWidth = Math.max(1, s * 0.05);
    ctx.beginPath();
    ctx.moveTo(x - w * 0.42, y - s);
    ctx.lineTo(x + w * 0.42, y - s);
    ctx.stroke();
    ctx.fillStyle = 'rgba(58, 36, 24, 1)';
    ctx.fillRect(x - w * 0.08, y - wall * 0.78, w * 0.17, wall * 0.78);
    ctx.fillStyle = 'rgba(255, 214, 120, 1)';
    ctx.fillRect(x - w * 0.36, y - wall * 0.68, w * 0.16, wall * 0.34);
    ctx.fillRect(x + w * 0.22, y - wall * 0.68, w * 0.16, wall * 0.34);
    for (let i = 0; i < 5; i += 1) {
      ctx.fillStyle = `rgba(240, 238, 236, ${0.34 - i * 0.055})`;
      ctx.beginPath();
      ctx.arc(x + w * 0.28 + i * s * 0.07, y - s * (1.2 + i * 0.13), s * (0.06 + i * 0.03), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private flowers(t: Thing): void {
    const { ctx } = this;
    const { x, y } = this.at(t);
    const rand = makeRng(t.seed);
    const r = (3.4 / t.place.depth) * this.px * t.coat;
    for (let i = 0; i < 30; i += 1) {
      const a = rand() * Math.PI * 2;
      const d = Math.sqrt(rand()) * r;
      const size = Math.max(1.1, r * (0.03 + rand() * 0.05));
      ctx.fillStyle = css(t.tone, (rand() - 0.35) * 0.7, 0.92);
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.22 - size, size, size * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// ---- keeping a picture ------------------------------------------------------
// A finished picture is saved as a line of plain letters: the season, then five
// for each thing (what it is, where it stands, its colour).
const LETTERS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const MOST = 23;

export function encode(all: Thing[], season: SeasonId): string {
  const things = all.filter((t) => !t.planted || (inPicture(t.place) && t.grown > 0.5));
  const first = things.filter((t) => t.kind === 'mountain' || t.kind === 'cabin' || t.kind === 'glow').slice(-9);
  const rest = things.filter((t) => t.kind !== 'mountain' && t.kind !== 'cabin' && t.kind !== 'glow');
  const room = MOST - first.length;
  const step = Math.max(1, rest.length / room);
  const kept = first.slice();
  for (let i = 0; i < rest.length && kept.length < MOST; i += step) kept.push(rest[Math.floor(i)]);
  let out = season === 'winter' ? 'w' : season === 'autumn' ? 'a' : 's';
  const digit = (n: number): string => LETTERS[clamp(Math.round(n), 0, 61)];
  for (const t of kept) {
    const c = t.tone.clone().convertLinearToSRGB();
    const packed = Math.round(clamp(c.r, 0, 1) * 14) * 225 + Math.round(clamp(c.g, 0, 1) * 14) * 15 + Math.round(clamp(c.b, 0, 1) * 14);
    out += digit(KINDS.indexOf(t.kind)) + digit(t.place.u * 61) + digit(t.place.v * 61) + digit(Math.floor(packed / 62)) + digit(packed % 62);
  }
  return out;
}

export function decode(text: string): { things: Thing[]; season: SeasonId } {
  const season: SeasonId = text.startsWith('w') ? 'winter' : text.startsWith('a') ? 'autumn' : 'summer';
  const things: Thing[] = [];
  for (let i = 1; i + 4 < text.length; i += 5) {
    const n = [0, 1, 2, 3, 4].map((k) => LETTERS.indexOf(text.charAt(i + k)));
    if (n.some((value) => value < 0) || n[0] >= KINDS.length) continue;
    const packed = n[3] * 62 + n[4];
    const tone = new THREE.Color().setRGB(Math.min(1, Math.floor(packed / 225) / 14), (Math.floor(packed / 15) % 15) / 14, (packed % 15) / 14, THREE.SRGBColorSpace);
    things.push(makeThing(KINDS[n[0]], n[1] / 61, n[2] / 61, tone, isLeafy(tone)));
  }
  return { things, season };
}
