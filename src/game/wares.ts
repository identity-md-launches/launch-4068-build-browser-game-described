// Looks shared by the small things on the hearth and in the hand.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { stuff } from './build';
import { grainSurface, woodSurface } from './textures';

export const glaze = (kit: Kit): THREE.MeshStandardMaterial => stuff(grainSurface(kit, 151, 7, 7), { roughness: 0.32, bump: 0.5, tint: 0x5f8f96 });
export const iron = (kit: Kit): THREE.MeshStandardMaterial => stuff(grainSurface(kit, 152, 9, 9), { roughness: 0.42, metalness: 0.7, bump: 0.9, tint: 0x4a4b52 });
export const barkless = (kit: Kit): THREE.MeshStandardMaterial => stuff(woodSurface(kit, 153, [0.74, 0.545, 0.34], 0.3), { roughness: 0.8, bump: 1.4 });
