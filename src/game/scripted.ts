// Pictures nobody has to paint: Bob Ross's own canvas, which he works on all
// day, the valley behind the title, and what hangs on the wall before the
// player has finished a picture.
import * as THREE from 'three';
import type { Kind } from './land';
import { isLeafy, makeThing, type Thing } from './painting';

type Dab = [Kind, number, number, string];

function make(dabs: Dab[]): Thing[] {
  return dabs.map(([kind, u, v, hex]) => {
    const tone = new THREE.Color(hex);
    return makeThing(kind, u, Math.min(0.92, v * 1.12), tone, isLeafy(tone));
  });
}

/** In the order he paints them: sky first, then the far things, then the near. */
const HIS: Dab[] = [
  ['glow', 0.66, 0.46, '#f2c08a'], ['mountain', 0.62, 0.8, '#6d7690'], ['mountain', 0.36, 0.68, '#7c849c'], ['cloud', 0.24, 0.84, '#f5efe6'],
  ['cloud', 0.86, 0.74, '#f6e6da'], ['tree', 0.2, 0.33, '#4a7050'], ['tree', 0.27, 0.34, '#4a7050'], ['tree', 0.33, 0.33, '#557a55'],
  ['tree', 0.74, 0.33, '#4a7050'], ['tree', 0.8, 0.34, '#557a55'], ['tree', 0.88, 0.33, '#c98a3a'], ['cabin', 0.7, 0.19, '#8a5a34'],
  ['tree', 0.8, 0.16, '#3a6440'], ['tree', 0.87, 0.14, '#2f5a36'], ['flowers', 0.46, 0.12, '#e7c24a'], ['tree', 0.1, 0.1, '#2f5a36'],
  ['tree', 0.2, 0.06, '#28502f'], ['flowers', 0.62, 0.08, '#d9668a'], ['tree', 0.04, 0.04, '#24482b'], ['tree', 0.95, 0.05, '#28502f'],
];

const EVENING: Dab[] = [
  ['glow', 0.4, 0.5, '#f08a4a'], ['glow', 0.8, 0.62, '#b86a9a'], ['mountain', 0.3, 0.72, '#6a5a78'], ['mountain', 0.78, 0.66, '#7a6684'], ['cloud', 0.6, 0.82, '#f2b48a'],
  ['tree', 0.14, 0.33, '#3a4a4a'], ['tree', 0.22, 0.34, '#3a4a4a'], ['tree', 0.68, 0.33, '#3a4a4a'], ['tree', 0.86, 0.12, '#2a3d38'], ['tree', 0.93, 0.06, '#24342f'], ['tree', 0.08, 0.08, '#24342f'],
];

const GOLD: Dab[] = [
  ['mountain', 0.52, 0.86, '#7486a2'], ['cloud', 0.2, 0.78, '#ffffff'], ['cloud', 0.86, 0.86, '#ffffff'], ['tree', 0.1, 0.33, '#d08a2c'], ['tree', 0.18, 0.34, '#c25a24'], ['tree', 0.27, 0.33, '#dca23a'],
  ['tree', 0.7, 0.33, '#c8702a'], ['tree', 0.8, 0.34, '#e0a83c'], ['cabin', 0.3, 0.16, '#6a4630'], ['tree', 0.16, 0.12, '#c25a24'], ['tree', 0.9, 0.08, '#d98a2c'], ['tree', 0.8, 0.13, '#456a3a'], ['flowers', 0.55, 0.08, '#e7c24a'],
];

const TALL: Dab[] = [
  ['cloud', 0.42, 0.7, '#f0f2f6'], ['cloud', 0.7, 0.88, '#ffffff'], ['tree', 0.5, 0.33, '#4a7050'], ['tree', 0.56, 0.34, '#4a7050'], ['tree', 0.64, 0.33, '#4a7050'], ['tree', 0.18, 0.74, '#2c5a3a'],
  ['tree', 0.3, 0.6, '#35663f'], ['tree', 0.88, 0.68, '#2c5a3a'], ['cabin', 0.62, 0.15, '#9a6a40'], ['flowers', 0.4, 0.1, '#ffffff'], ['flowers', 0.52, 0.06, '#d8506a'],
];

export const bobsPicture = (): Thing[] => make(HIS);
export const wallPictures = (): Thing[][] => [make(EVENING), make(GOLD), make(TALL)];
