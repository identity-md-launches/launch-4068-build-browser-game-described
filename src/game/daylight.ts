// The day: where the sun is, what colour everything takes from it, and the sky
// itself. The sky and the lake read the same uniforms, so the water holds the
// colours the player brushes into the air.
import * as THREE from 'three';
import { clamp, mix, smooth } from './noise';

export const GLOWS = 6;

export const skyUniforms = {
  uSun: { value: new THREE.Vector3(0.6, 0.4, -0.7) },
  uSunTone: { value: new THREE.Color(1, 0.9, 0.7) },
  uZenith: { value: new THREE.Color(0.1, 0.3, 0.7) },
  uHorizon: { value: new THREE.Color(0.7, 0.8, 0.9) },
  uGlowDir: { value: Array.from({ length: GLOWS }, () => new THREE.Vector3(0, 0.2, -1)) },
  uGlowTone: { value: Array.from({ length: GLOWS }, () => new THREE.Vector3(0, 0, 0)) },
  uGlowSize: { value: new Array<number>(GLOWS).fill(0.3) },
  uNight: { value: 0 },
  /** 0 a clear sky, 1 a sky full of rain. */
  uCover: { value: 0 },
  /** How bright the rainbow is. */
  uBow: { value: 0 },
  uTime: { value: 0 },
};

export const SKY_GLSL = `
uniform vec3 uSun; uniform vec3 uSunTone; uniform vec3 uZenith; uniform vec3 uHorizon;
uniform vec3 uGlowDir[${GLOWS}]; uniform vec3 uGlowTone[${GLOWS}]; uniform float uGlowSize[${GLOWS}];
uniform float uNight; uniform float uTime; uniform float uCover; uniform float uBow;
float skyHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float skyNoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(skyHash(i), skyHash(i + vec2(1.0, 0.0)), f.x), mix(skyHash(i + vec2(0.0, 1.0)), skyHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
vec3 skyColour(vec3 dir, float disc) {
  float up = max(dir.y, 0.0);
  // The bands are broken up a little, like a sky laid on with a wide brush.
  vec2 flat2 = dir.xz / max(0.12, dir.y + 0.18);
  float streak = skyNoise(vec2(flat2.x * 0.9 + uTime * 0.004, flat2.y * 3.0)) - 0.5;
  streak += (skyNoise(vec2(flat2.x * 2.7, flat2.y * 9.0)) - 0.5) * 0.5;
  float t = pow(clamp(up + streak * 0.035, 0.0, 1.0), 0.52);
  vec3 c = mix(uHorizon, uZenith, clamp(t * 1.25, 0.0, 1.0));
  float d = max(dot(dir, uSun), 0.0);
  c += uSunTone * (pow(d, 5.0) * 0.16 + pow(d, 42.0) * 0.3);
  for (int i = 0; i < ${GLOWS}; i += 1) {
    float away = distance(dir * vec3(1.0, 1.7, 1.0), uGlowDir[i] * vec3(1.0, 1.7, 1.0)) / uGlowSize[i];
    float amount = exp(-away * away * 2.2) * (0.72 + streak * 0.9);
    c = mix(c, uGlowTone[i], clamp(amount, 0.0, 0.85) * step(0.0001, dot(uGlowTone[i], vec3(1.0))));
  }
  // The shower: soft grey bellies of cloud moving over.
  float belly = skyNoise(flat2 * vec2(1.1, 2.2) + vec2(uTime * 0.05, uTime * 0.02)) * 0.6 + skyNoise(flat2 * vec2(3.0, 5.0) + vec2(uTime * 0.08, 0.0)) * 0.4;
  c = mix(c, uHorizon * vec3(0.8, 0.85, 0.94) * (0.62 + belly * 0.55), uCover * 0.8);
  if (uBow > 0.001) {
    float turn = acos(clamp(dot(dir, normalize(vec3(-0.24, -0.3, -0.92))), -1.0, 1.0));
    float h = (turn - 0.47) / 0.075;
    vec3 hue = clamp(abs(fract(vec3(0.76, 0.42, 0.09) + (1.0 - clamp(h, 0.0, 1.0)) * 0.76) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
    float band = smoothstep(0.0, 0.2, h) * smoothstep(1.0, 0.8, h);
    c += (hue * 0.34 * band + 0.05 * smoothstep(0.3, -2.5, h)) * uBow * smoothstep(-0.02, 0.05, dir.y);
  }
  c += uSunTone * smoothstep(0.99925, 0.99955, d) * 9.0 * disc * (1.0 - uCover);
  float star = step(0.9975, skyHash(floor(dir.xy * 260.0 / max(0.2, -dir.z + 0.4))));
  c += vec3(0.9, 0.95, 1.0) * star * uNight * smoothstep(0.08, 0.35, dir.y);
  return c;
}`;

export function buildSky(): THREE.Mesh {
  const material = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    vertexShader: 'varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w * 0.99999; }',
    fragmentShader: `${SKY_GLSL}
      varying vec3 vDir;
      void main() {
        gl_FragColor = vec4(skyColour(normalize(vDir), 1.0), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

interface Hour { at: number; zenith: THREE.Color; horizon: THREE.Color; sun: THREE.Color; strength: number; fill: number; fog: number }
const hour = (at: number, zenith: string, horizon: string, sun: string, strength: number, fill: number, fog: number): Hour => ({
  at, zenith: new THREE.Color(zenith), horizon: new THREE.Color(horizon), sun: new THREE.Color(sun), strength, fill, fog,
});

// Early mist, a clear noon, a long gold afternoon, sunset, first stars.
const HOURS: Hour[] = [
  hour(0, '#4f7fb4', '#f3dcc0', '#ffd2a0', 2.3, 0.62, 0.0023),
  hour(0.18, '#3d78bd', '#cfe0ea', '#ffe9c8', 3.1, 0.8, 0.0015),
  hour(0.48, '#2f6fbe', '#c4dcec', '#fff4e0', 3.5, 0.9, 0.0011),
  hour(0.7, '#3a70b0', '#eed9b4', '#ffdca0', 3.3, 0.78, 0.0012),
  hour(0.85, '#41608f', '#ffb46c', '#ffae5e', 2.9, 0.55, 0.0014),
  hour(0.95, '#3a4a78', '#ff8250', '#ff7f3c', 1.9, 0.4, 0.0016),
  hour(1, '#28335e', '#ef6a4a', '#ff6a34', 0.9, 0.3, 0.0018),
];

const WET_HIGH = new THREE.Color('#6f8aa6');
const WET_LOW = new THREE.Color('#b9c6cf');

export interface Light { sun: THREE.Color; strength: number; fill: number; fog: number; horizon: THREE.Color; zenith: THREE.Color; dusk: number }

const light: Light = { sun: new THREE.Color(), strength: 1, fill: 1, fog: 0.002, horizon: new THREE.Color(), zenith: new THREE.Color(), dusk: 0 };

/** Set the sky for a time of day (0 early, 1 sunset) and return what the lamps and the fog should be. */
export function setDay(t: number, rain = 0, bow = 0): Light {
  let i = 0;
  while (i < HOURS.length - 2 && t > HOURS[i + 1].at) i += 1;
  const a = HOURS[i];
  const b = HOURS[i + 1];
  const f = clamp((t - a.at) / (b.at - a.at), 0, 1);
  light.zenith.lerpColors(a.zenith, b.zenith, f);
  light.horizon.lerpColors(a.horizon, b.horizon, f);
  light.sun.lerpColors(a.sun, b.sun, f);
  light.strength = mix(a.strength, b.strength, f);
  light.fill = mix(a.fill, b.fill, f);
  light.fog = mix(a.fog, b.fog, f);
  light.dusk = smooth(0.72, 0.97, t);
  // A shower takes the edge off the sun and brings the far hills nearer.
  light.zenith.lerp(WET_HIGH, rain * 0.6);
  light.horizon.lerp(WET_LOW, rain * 0.65);
  light.strength *= 1 - rain * 0.66;
  light.fill *= 1 + rain * 0.06;
  light.fog += rain * 0.0021;
  skyUniforms.uCover.value = rain;
  skyUniforms.uBow.value = bow;
  // The sun climbs from the right of the window, crosses, and goes down behind the far bank.
  const rise = t < 0.42 ? Math.sin((t / 0.42) * Math.PI * 0.5) : Math.cos(((t - 0.42) / 0.58) * Math.PI * 0.5);
  const height = (t < 0.42 ? mix(17, 46, rise) : mix(1.6, 46, rise)) * (Math.PI / 180);
  const around = mix(62, -13, Math.pow(t, 0.9)) * (Math.PI / 180);
  skyUniforms.uSun.value.set(Math.sin(around) * Math.cos(height), Math.sin(height), -Math.cos(around) * Math.cos(height));
  skyUniforms.uSunTone.value.copy(light.sun).multiplyScalar(1 - rain * 0.8);
  skyUniforms.uZenith.value.copy(light.zenith);
  skyUniforms.uHorizon.value.copy(light.horizon);
  skyUniforms.uNight.value = smooth(0.94, 1, t) * 0.7;
  return light;
}

/** What shiny and rough surfaces see around them: a pale window side, warm timber elsewhere. */
export function surroundings(renderer: THREE.WebGLRenderer): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(20, 32, 16),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vDir; void main() {
        vec3 d = normalize(vDir);
        vec3 sky = mix(vec3(0.95, 0.92, 0.86), vec3(0.42, 0.6, 0.9), smoothstep(0.0, 0.7, d.y));
        vec3 ground = vec3(0.2, 0.16, 0.1);
        vec3 c = mix(ground, sky, smoothstep(-0.12, 0.1, d.y));
        c *= mix(0.45, 1.5, smoothstep(0.3, -0.6, d.z));
        gl_FragColor = vec4(c, 1.0);
      }`,
    }),
  );
  scene.add(dome);
  const maker = new THREE.PMREMGenerator(renderer);
  const target = maker.fromScene(scene, 0.03);
  maker.dispose();
  return target.texture;
}
