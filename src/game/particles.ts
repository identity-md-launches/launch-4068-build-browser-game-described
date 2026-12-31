// One pool of soft points for everything small in the air: embers, dust in the
// window light, flecks of paint, and the sparkle where a new thing takes root.
import * as THREE from 'three';

const VERTEX = `
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vColor = aColor;
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.05);
  gl_Position = projectionMatrix * mv;
}`;

const FRAGMENT = `
varying vec4 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Spark {
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number;
  life: number; size: number;
  r: number; g: number; b: number;
  lift?: number;
  drag?: number;
}

const STRIDE = 14;

export class Particles {
  readonly points: THREE.Points;
  private count = 0;
  private readonly data: Float32Array;
  private readonly position: THREE.BufferAttribute;
  private readonly colour: THREE.BufferAttribute;
  private readonly size: THREE.BufferAttribute;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly uniforms = { uScale: { value: 600 } };

  constructor(private readonly capacity: number) {
    this.data = new Float32Array(capacity * STRIDE);
    this.position = new THREE.BufferAttribute(new Float32Array(capacity * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.colour = new THREE.BufferAttribute(new Float32Array(capacity * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.size = new THREE.BufferAttribute(new Float32Array(capacity), 1).setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.position);
    this.geometry.setAttribute('aColor', this.colour);
    this.geometry.setAttribute('aSize', this.size);
    this.points = new THREE.Points(this.geometry, new THREE.ShaderMaterial({ vertexShader: VERTEX, fragmentShader: FRAGMENT, uniforms: this.uniforms, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this.geometry.setDrawRange(0, 0);
  }

  emit(s: Spark): void {
    if (this.count >= this.capacity) return;
    this.data.set([s.x, s.y, s.z, s.vx, s.vy, s.vz, s.life, s.life, s.size, s.r, s.g, s.b, s.lift ?? 0, s.drag ?? 0], this.count * STRIDE);
    this.count += 1;
  }

  burst(x: number, y: number, z: number, amount: number, speed: number, life: number, size: number, tone: THREE.Color, lift: number): void {
    for (let i = 0; i < amount; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const up = Math.random() * 2 - 1;
      const flat = Math.sqrt(1 - up * up);
      const v = speed * (0.35 + Math.random() * 0.65);
      this.emit({ x, y, z, vx: Math.cos(a) * flat * v, vy: up * v * 0.6 + speed * 0.25, vz: Math.sin(a) * flat * v, life: life * (0.5 + Math.random() * 0.5), size: size * (0.6 + Math.random() * 0.8), r: tone.r, g: tone.g, b: tone.b, lift, drag: 1.4 });
    }
  }

  clear(): void { this.count = 0; }

  update(dt: number, viewHeight: number, fov: number): void {
    const d = this.data;
    let i = 0;
    while (i < this.count) {
      const o = i * STRIDE;
      d[o + 6] -= dt;
      if (d[o + 6] <= 0) {
        this.count -= 1;
        d.copyWithin(o, this.count * STRIDE, (this.count + 1) * STRIDE);
        continue;
      }
      const drag = Math.max(0, 1 - d[o + 13] * dt);
      d[o + 3] *= drag;
      d[o + 4] = d[o + 4] * drag + d[o + 12] * dt;
      d[o + 5] *= drag;
      d[o] += d[o + 3] * dt;
      d[o + 1] += d[o + 4] * dt;
      d[o + 2] += d[o + 5] * dt;
      const t = d[o + 6] / d[o + 7];
      this.position.setXYZ(i, d[o], d[o + 1], d[o + 2]);
      this.colour.setXYZW(i, d[o + 9], d[o + 10], d[o + 11], Math.min(1, t * 2.5) * Math.min(1, (1 - t) * 8));
      this.size.setX(i, d[o + 8] * (0.6 + 0.4 * t));
      i += 1;
    }
    this.geometry.setDrawRange(0, this.count);
    this.position.needsUpdate = true;
    this.colour.needsUpdate = true;
    this.size.needsUpdate = true;
    this.uniforms.uScale.value = viewHeight / (2 * Math.tan((fov * Math.PI) / 360));
  }
}
