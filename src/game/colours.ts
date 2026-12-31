// The paints on the palette and what happens when they meet on the brush.
import * as THREE from 'three';

export interface Pigment { name: string; tone: THREE.Color; strength: number }

const pigment = (name: string, hex: string, strength: number): Pigment => ({ name, tone: new THREE.Color(hex), strength });

export const PIGMENTS: Pigment[] = [
  pigment('Titanium white', '#f7f4ea', 1),
  pigment('Cadmium yellow', '#fbc81a', 1.1),
  pigment('Yellow ochre', '#c98d2c', 1),
  pigment('Bright red', '#d8301d', 0.9),
  pigment('Alizarin crimson', '#8e1838', 0.75),
  pigment('Phthalo blue', '#1a4fa0', 0.7),
  pigment('Sap green', '#4d7a28', 0.9),
  pigment('Van Dyke brown', '#55331f', 0.8),
];

/** The three dishes on the grinding stand. Each holds a paint the player has ground from petals. */
export const DISHES: Pigment[] = [0, 1, 2].map(() => pigment('', '#c9b79a', 1));

/** Everything a brush can be touched to: the palette first, then the dishes. */
export const PAINTS: Pigment[] = [...PIGMENTS, ...DISHES];

/** What is on the brush: a few parts of each paint. New paint pushes older paint out. */
export class BrushLoad {
  readonly parts: number[] = PAINTS.map(() => 0);

  get total(): number { return this.parts.reduce((sum, part) => sum + part, 0); }

  get clean(): boolean { return this.total < 0.05; }

  /** How many different paints are on the brush in an amount that shows. */
  get kinds(): number { return this.parts.filter((part) => part > 0.2).length; }

  /** How much of what is on the brush was ground from petals, 0 to 1. */
  get petals(): number {
    const total = this.total;
    return total < 0.05 ? 0 : this.parts.reduce((sum, part, i) => sum + (i >= PIGMENTS.length ? part : 0), 0) / total;
  }

  add(index: number): void {
    const total = this.total;
    if (total > 4) for (let i = 0; i < this.parts.length; i += 1) this.parts[i] *= 4 / total;
    this.parts[index] += 1;
  }

  wash(): void { this.parts.fill(0); }

  /** A number that is the same for the same set of paints, for counting the mixes a player has made. */
  key(): number { return this.parts.reduce((sum, part, i) => sum + (part > 0.2 ? 1 << i : 0), 0); }

  /**
   * Paint mixes by taking light away, so blue and yellow make green: the tone
   * is the weighted geometric mean of each paint's reflectance.
   */
  tone(out: THREE.Color): THREE.Color {
    let r = 0;
    let g = 0;
    let b = 0;
    let total = 0;
    this.parts.forEach((part, i) => {
      if (part <= 0) return;
      const weight = part * PAINTS[i].strength;
      const tone = PAINTS[i].tone;
      r += Math.log(Math.max(0.012, tone.r)) * weight;
      g += Math.log(Math.max(0.012, tone.g)) * weight;
      b += Math.log(Math.max(0.012, tone.b)) * weight;
      total += weight;
    });
    if (total <= 0) return out.setRGB(0.8, 0.76, 0.66);
    return out.setRGB(Math.exp(r / total), Math.exp(g / total), Math.exp(b / total));
  }
}

/** A canvas fill for a tone, made lighter (above 0) or darker (below 0). */
export function css(tone: THREE.Color, shade: number, alpha: number): string {
  const to = shade > 0 ? 1 : 0;
  const t = Math.abs(shade);
  const channel = (value: number): number => {
    const v = value <= 0.0031308 ? value * 12.92 : 1.055 * Math.pow(value, 1 / 2.4) - 0.055;
    return Math.round(Math.max(0, Math.min(1, v + (to - v) * t)) * 255);
  };
  return `rgba(${channel(tone.r)}, ${channel(tone.g)}, ${channel(tone.b)}, ${alpha})`;
}
