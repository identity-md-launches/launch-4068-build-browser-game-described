// Sunlight you can see: long pale shafts leaning in through the big window.
// They follow the sun, warm up with the evening and go out in the rain.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { skyUniforms, type Light } from './daylight';
import { clamp, makeRng, smooth } from './noise';

// Just inside the sill, so no shaft is cut in two by it.
const OPENING = { half: 2.55, low: 0.92, high: 2.8, z: -3.64 };
/** The edge of the eaves outside, which cuts off the high sun. */
const EAVES = { y: 3.02, out: 1.56 };

export class Beams {
  private readonly uniforms = {
    uSun: skyUniforms.uSun,
    uTone: { value: new THREE.Color() },
    uPower: { value: 0 },
    uTop: { value: OPENING.high },
    uTime: { value: 0 },
  };
  private readonly mesh: THREE.Mesh;

  constructor(kit: Kit, scene: THREE.Scene) {
    const rand = makeRng(77);
    const slices = kit.quality === 'low' ? 18 : 28;
    const at: number[] = [];
    const own: number[] = [];
    const index: number[] = [];
    for (let i = 0; i < slices; i += 1) {
      const x = -OPENING.half + ((i + 0.2 + rand() * 0.6) / slices) * OPENING.half * 2;
      // Nothing comes through the window posts.
      if (Math.abs(Math.abs(x) - 0.92) < 0.07) continue;
      const strength = 0.45 + rand() * 0.75;
      const o = at.length / 3;
      for (const [h, l] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { at.push(x, h, l); own.push(strength, rand() * 9); }
      index.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    geometry.setAttribute('aOwn', new THREE.Float32BufferAttribute(own, 2));
    geometry.setIndex(index);
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute vec2 aOwn;
        uniform vec3 uSun; uniform float uTop;
        varying vec2 vAt; varying float vOwn; varying vec3 vWorld;
        void main() {
          vAt = position.yz;
          vOwn = aOwn.x;
          vec3 p = vec3(position.x, mix(${OPENING.low.toFixed(2)}, uTop, position.y), ${OPENING.z.toFixed(2)});
          p -= uSun * position.z * 6.2;
          vWorld = p;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 uSun; uniform vec3 uTone; uniform float uPower; uniform float uTime;
        varying vec2 vAt; varying float vOwn; varying vec3 vWorld;
        void main() {
          vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), uSun));
          vec3 look = normalize(vWorld - cameraPosition);
          // A slice seen edge on, or from right up against it, would show as a line.
          float face = smoothstep(0.04, 0.5, abs(dot(side, look))) * smoothstep(0.4, 1.7, distance(vWorld, cameraPosition));
          float ends = pow(1.0 - vAt.y, 1.5) * smoothstep(0.0, 0.06, vAt.y);
          float rims = smoothstep(0.0, 0.2, vAt.x) * smoothstep(1.0, 0.8, vAt.x);
          float drift = 0.8 + 0.2 * sin(vWorld.y * 5.0 + vWorld.x * 3.0 + uTime * 0.35) * sin(vWorld.z * 2.0 - uTime * 0.21);
          gl_FragColor = vec4(uTone * uPower * vOwn * face * ends * rims * drift, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    scene.add(this.mesh);
  }

  update(light: Light, day: number, rain: number, clock: number): void {
    const sun = skyUniforms.uSun.value;
    const steep = sun.y / Math.max(0.1, -sun.z);
    this.uniforms.uTop.value = clamp(EAVES.y - steep * EAVES.out, OPENING.low + 0.2, OPENING.high);
    this.uniforms.uTone.value.copy(light.sun);
    this.uniforms.uTime.value = clock;
    // Strongest early and late, when the light lies low.
    const low = 1 - smooth(0.12, 0.34, day) * (1 - smooth(0.6, 0.78, day)) * 0.45;
    this.uniforms.uPower.value = 0.085 * (light.strength / 3) * low * Math.pow(1 - rain, 2);
    this.mesh.visible = this.uniforms.uPower.value > 0.002;
  }
}
