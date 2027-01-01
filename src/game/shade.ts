// The dark that lies under things. The sun's real shadows are drawn only round
// the player; a tree across the lake is grounded by one of these soft patches,
// which turns and stretches with the sun like a shadow would.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { skyUniforms, type Light } from './daylight';
import { heightAt } from './land';
import { clamp } from './noise';
import { context, finish } from './textures';

/** Something on the ground: where, how tall, and how far it spreads. */
export interface Stander { x: number; z: number; tall: number; wide: number }

const MOST = 520;

/** A long soft patch, darkest at the foot (low on the sheet) and thinning towards the tip. */
function patchTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const ctx = context(canvas);
  const spot = (x: number, y: number, r: number, alpha: number): void => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(0, 0, 0, ${alpha})`);
    g.addColorStop(0.55, `rgba(0, 0, 0, ${alpha * 0.72})`);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  for (let i = 0; i < 9; i += 1) {
    const f = i / 8;
    spot(64, 90 - f * 72, 42 - f * 27, 0.5 - f * 0.18);
  }
  spot(64, 92, 36, 0.8);
  return finish(canvas, false, true);
}

export class Shade {
  private readonly mesh: THREE.InstancedMesh;
  private readonly look: THREE.MeshBasicMaterial;
  private readonly matrix = new THREE.Matrix4();
  private readonly along = new THREE.Vector3();
  private readonly across = new THREE.Vector3();
  private readonly up = new THREE.Vector3();
  private readonly foot = new THREE.Vector3();
  private wait = 0;
  private last = -1;

  constructor(kit: Kit, scene: THREE.Scene, private readonly old: Stander[]) {
    this.look = new THREE.MeshBasicMaterial({ map: patchTexture(kit), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    // The foot of the thing sits a quarter of the way up the sheet.
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).translate(0, 0.25, 0), this.look, MOST);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1;
    this.mesh.count = 0;
    scene.add(this.mesh);
  }

  private lay(slot: number, s: Stander, stretch: number): void {
    const sun = skyUniforms.uSun.value;
    const flat = Math.max(0.05, Math.hypot(sun.x, sun.z));
    const ax = -sun.x / flat;
    const az = -sun.z / flat;
    const long = s.wide * 0.8 + s.tall * stretch;
    const y = heightAt(s.x, s.z);
    this.along.set(ax * long, heightAt(s.x + ax * long * 0.6, s.z + az * long * 0.6) - y, az * long);
    this.across.set(-az, 0, ax);
    // Level across the slope as well, so neither side sinks into it.
    this.across.y = (heightAt(s.x - az * s.wide * 0.5, s.z + ax * s.wide * 0.5) - heightAt(s.x + az * s.wide * 0.5, s.z - ax * s.wide * 0.5)) / s.wide;
    this.across.multiplyScalar(s.wide);
    this.up.crossVectors(this.across, this.along).normalize();
    this.matrix.makeBasis(this.across, this.along, this.up);
    this.matrix.setPosition(this.foot.set(s.x, y + 0.07 + Math.hypot(s.x, s.z) * 0.0016, s.z));
    this.mesh.setMatrixAt(slot, this.matrix);
  }

  /** `movers` are laid again every frame; what stands still, twice a second. */
  update(dt: number, light: Light, movers: Stander[], still: () => Stander[]): void {
    const height = Math.max(0.05, skyUniforms.uSun.value.y);
    const stretch = clamp((Math.sqrt(1 - height * height) / height) * 0.4, 0.2, 0.85);
    this.look.opacity = 0.4 + clamp(light.strength / 3.5, 0, 1) * 0.32;
    movers.forEach((s, i) => this.lay(i, s, stretch));
    this.wait -= dt;
    if (this.wait <= 0 || movers.length !== this.last) {
      this.wait = 0.5;
      this.last = movers.length;
      const all = [...still(), ...this.old].slice(0, MOST - movers.length);
      all.forEach((s, i) => this.lay(movers.length + i, s, stretch));
      this.mesh.count = movers.length + all.length;
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
