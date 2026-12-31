// The midday shower. Rain falls round wherever the player is, never inside the
// cabin, and is drawn as short streaks moved entirely by the graphics chip.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export class Shower {
  private readonly uniforms = { uTime: { value: 0 }, uAmount: { value: 0 }, uEye: { value: new THREE.Vector3() }, uTone: { value: new THREE.Color(0.7, 0.78, 0.86) } };
  private readonly streaks: THREE.LineSegments;

  constructor(kit: Kit, scene: THREE.Scene) {
    const count = kit.quality === 'low' ? 700 : kit.quality === 'medium' ? 1500 : 2400;
    const at = new Float32Array(count * 6);
    const end = new Float32Array(count * 2);
    for (let i = 0; i < count; i += 1) {
      const p = [Math.random(), Math.random(), Math.random()];
      at.set([...p, ...p], i * 6);
      end[i * 2 + 1] = 1;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(at, 3));
    geometry.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute float aEnd;
        uniform float uTime; uniform vec3 uEye;
        varying float vShow;
        void main() {
          vec3 box = vec3(34.0, 15.0, 34.0);
          vec3 p = position * box;
          float pace = 11.0 + fract(position.x * 57.0) * 4.0;
          p.y -= uTime * pace;
          p.x -= uTime * 1.3;
          vec3 at = uEye + mod(p - uEye, box) - box * 0.5;
          // Nothing falls under the cabin roof.
          vec2 roof = step(vec2(-6.4, -5.3), at.xz) * step(at.xz, vec2(6.4, 5.3));
          vShow = (1.0 - roof.x * roof.y) * (0.45 + 0.55 * aEnd);
          at += aEnd * vec3(0.06, 0.62, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.0);
        }`,
      fragmentShader: `
        uniform float uAmount; uniform vec3 uTone;
        varying float vShow;
        void main() {
          gl_FragColor = vec4(uTone, vShow * uAmount * 0.42);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.streaks = new THREE.LineSegments(geometry, material);
    this.streaks.frustumCulled = false;
    this.streaks.renderOrder = 4;
    this.streaks.visible = false;
    scene.add(this.streaks);
  }

  update(dt: number, amount: number, eye: THREE.Vector3, horizon: THREE.Color): void {
    this.streaks.visible = amount > 0.02;
    if (!this.streaks.visible) return;
    this.uniforms.uTime.value += dt;
    this.uniforms.uAmount.value = amount;
    this.uniforms.uEye.value.copy(eye);
    this.uniforms.uTone.value.copy(horizon).lerp(new THREE.Color(1, 1, 1), 0.35);
  }
}
