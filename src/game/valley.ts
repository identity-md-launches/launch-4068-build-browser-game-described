// The valley before anyone paints it: meadow, lake, bank and hills, the old
// wood behind the cabin, a landing stage, and the birds. What the player
// paints is added by growth.ts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch, log, plank, stuff, swaying, wind } from './build';
import { buildSky, SKY_GLSL, skyUniforms, type Light } from './daylight';
import { heightAt, JETTY, LAKE_Y, pathAt, SEASONS, type SeasonId } from './land';
import { clamp, fbm2, makeRng, mix, noise2, smooth } from './noise';
import type { Stander } from './shade';
import { grainSurface, grassTexture, groundSurface, stoneSurface, strokeSurface, woodSurface } from './textures';
import type { TreeKit } from './trees';

export interface Valley {
  dress(season: SeasonId): void;
  update(dt: number, clock: number, light: Light, camera: THREE.Camera, rain: number): void;
  /** Whether one of the old trees stands within reach of this spot. */
  wooded(x: number, z: number, reach: number): boolean;
  /** The old trees and the stones on the bank, for the dark under them. */
  readonly standing: Stander[];
  /** The old trees throw shadows only while someone walks among them. */
  shadows(on: boolean): void;
  /** Keeps a walker out of the lake and inside the meadow. Changes the point it is given. */
  keepIn(at: THREE.Vector3): void;
}

const lakeUniforms = {
  ...skyUniforms,
  uBank: { value: new THREE.Color(0.06, 0.1, 0.05) },
  uHaze: { value: new THREE.Color(0.7, 0.8, 0.9) },
  uFog: { value: 0.002 },
  uRain: { value: 0 },
};

function buildLake(): THREE.Mesh {
  const material = new THREE.ShaderMaterial({
    uniforms: lakeUniforms,
    vertexShader: 'varying vec3 vAt; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vAt = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `${SKY_GLSL}
      uniform vec3 uBank; uniform vec3 uHaze; uniform float uFog; uniform float uRain;
      varying vec3 vAt;
      float ripple(vec2 p) {
        float t = uTime;
        return skyNoise(p * vec2(0.35, 1.1) + vec2(t * 0.14, t * 0.24)) + 0.5 * skyNoise(p * vec2(0.9, 2.4) - vec2(t * 0.25, t * 0.1)) + 0.2 * skyNoise(p * vec2(3.0, 6.0) + vec2(0.0, t * 0.6));
      }
      void main() {
        vec3 away = vAt - cameraPosition;
        float dist = length(away);
        vec3 look = away / dist;
        vec2 p = vAt.xz;
        float t2 = uTime;
        float e = 0.12;
        float h = ripple(p);
        vec2 slope = vec2(ripple(p + vec2(e, 0.0)) - h, ripple(p + vec2(0.0, e)) - h) / e;
        float calm = (0.05 + uRain * 0.09) / (1.0 + dist * dist * 0.0009);
        vec3 n = normalize(vec3(-slope.x * calm, 1.0, -slope.y * calm));
        vec3 r = reflect(look, n);
        r.y = abs(r.y);
        vec3 mirror = skyColour(normalize(r), 0.35);
        // The dark of the far bank lies on the water where the view is low.
        mirror = mix(uBank * (0.5 + uHorizon * 1.1), mirror, smoothstep(0.035, 0.105, r.y + (h - 0.9) * 0.02));
        // Long bands of still and ruffled water, wide enough to read from the window.
        float band = skyNoise(vec2(p.x * 0.012 + t2 * 0.01, p.y * 0.085)) * 0.6 + skyNoise(vec2(p.x * 0.05, p.y * 0.3 + t2 * 0.05)) * 0.4;
        mirror *= 0.86 + band * 0.28;
        float fresnel = 0.16 + 0.84 * pow(1.0 - max(dot(-look, n), 0.0), 4.0);
        vec3 deep = vec3(0.025, 0.085, 0.1) * (0.4 + uHorizon * 0.9);
        vec3 c = mix(deep, mirror, fresnel);
        c += uSunTone * pow(max(dot(normalize(r), uSun), 0.0), 380.0) * 2.4;
        float f = 1.0 - exp(-pow(uFog * dist, 2.0));
        gl_FragColor = vec4(mix(c, uHaze, f), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(420, 170).rotateX(-Math.PI / 2), material);
  mesh.position.set(0, LAKE_Y, -150);
  return mesh;
}

export function buildValley(kit: Kit, scene: THREE.Scene, trees: TreeKit): Valley {
  const sky = buildSky();
  scene.add(sky);
  const lake = buildLake();
  scene.add(lake);

  // ---- the land ------------------------------------------------------------
  const cols = kit.quality === 'low' ? 150 : 230;
  const rows = kit.quality === 'low' ? 160 : 250;
  const spread = (value: number, reach: number): number => Math.sign(value) * Math.pow(Math.abs(value), 1.9) * reach;
  const position = new Float32Array((cols + 1) * (rows + 1) * 3);
  const uv = new Float32Array((cols + 1) * (rows + 1) * 2);
  const index: number[] = [];
  for (let j = 0; j <= rows; j += 1) {
    const z = -spread(mix(-0.38, 1, j / rows), 640);
    for (let i = 0; i <= cols; i += 1) {
      const x = spread((i / cols) * 2 - 1, 430);
      const o = j * (cols + 1) + i;
      position[o * 3] = x;
      // Under the cabin and its deck the ground is held down, clear of the floor.
      const under = x > -6.2 && x < 9.8 && z > -5.2 && z < 4.8;
      position[o * 3 + 1] = under ? -0.75 : heightAt(x, z);
      position[o * 3 + 2] = z;
      uv[o * 2] = x * 0.13;
      uv[o * 2 + 1] = z * 0.13;
      if (i < cols && j < rows) index.push(o, o + 1, o + cols + 1, o + 1, o + cols + 2, o + cols + 1);
    }
  }
  const landGeometry = new THREE.BufferGeometry();
  landGeometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
  landGeometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  const landColour = new THREE.BufferAttribute(new Float32Array(position.length), 3);
  landGeometry.setAttribute('color', landColour);
  landGeometry.setIndex(index);
  landGeometry.computeVertexNormals();
  const landMaterial = stuff(groundSurface(kit, 3), { roughness: 0.97, bump: 0.3, vertexColors: true });
  landMaterial.envMapIntensity = 0.55;
  const land = new THREE.Mesh(landGeometry, landMaterial);
  land.receiveShadow = true;
  scene.add(land);

  // Two far ranges, mostly haze.
  const rangeMaterial = stuff(stoneSurface(kit, 61), { roughness: 1, bump: 2, tint: 0x6d8299 });
  for (let r = 0; r < 2; r += 1) {
    const reach = 690 + r * 110;
    const steps = 220;
    const at: number[] = [];
    const st: number[] = [];
    const faces: number[] = [];
    for (let i = 0; i <= steps; i += 1) {
      const a = (i / steps) * Math.PI * 2;
      const crest = 16 + r * 26 + fbm2(Math.cos(a) * 5 + 20 + r * 7, Math.sin(a) * 5 + 20, 5) * (34 + r * 34);
      at.push(Math.sin(a) * reach, -30, -Math.cos(a) * reach, Math.sin(a) * (reach + 60), crest, -Math.cos(a) * (reach + 60));
      st.push(i * 0.5, 0, i * 0.5, 2);
      if (i < steps) faces.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(st, 2));
    geometry.setIndex(faces);
    geometry.computeVertexNormals();
    const range = new THREE.Mesh(geometry, rangeMaterial);
    range.material.side = THREE.DoubleSide;
    scene.add(range);
  }

  // ---- the old wood: trees that were always here, outside the picture ------
  const rand = makeRng(404);
  const spots: Array<[number, number, number]> = [];
  for (let tries = 0; tries < 4000 && spots.length < 190; tries += 1) {
    const x = (rand() * 2 - 1) * 170;
    const z = mix(82, -230, rand());
    const d = -z;
    if (Math.hypot(x, z) < 19 || (d > -5 && Math.abs(x) < d * 0.6 + 15)) continue;
    if (heightAt(x, z) < LAKE_Y + 0.8) continue;
    if (Math.abs(x) > 60 && rand() < 0.35) continue;
    spots.push([x, z, 7 + rand() * 7 + Math.max(0, Math.abs(x) - 60) * 0.03]);
  }
  const wood = new THREE.InstancedMesh(trees.evergreen, trees.foliage, spots.length);
  const boles = new THREE.InstancedMesh(trees.trunk, trees.bark, spots.length);
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const upward = new THREE.Vector3(0, 1, 0);
  spots.forEach(([x, z, size], i) => {
    turn.setFromAxisAngle(upward, rand() * 6);
    matrix.compose(new THREE.Vector3(x, heightAt(x, z) - 0.15, z), turn, new THREE.Vector3(size * (0.9 + rand() * 0.3), size, size * (0.9 + rand() * 0.3)));
    wood.setMatrixAt(i, matrix);
    boles.setMatrixAt(i, matrix);
  });
  for (const mesh of [wood, boles]) { mesh.castShadow = true; mesh.receiveShadow = true; mesh.computeBoundingSphere(); scene.add(mesh); }

  // ---- meadow grass --------------------------------------------------------
  const tuft = new THREE.PlaneGeometry(1, 1, 1, 1).translate(0, 0.46, 0);
  const second = tuft.clone().rotateY(Math.PI / 2);
  const blades = new THREE.BufferGeometry();
  const join = (name: 'position' | 'uv', size: number): number[] => {
    const a = tuft.getAttribute(name);
    const b = second.getAttribute(name);
    const out: number[] = [];
    for (const part of [a, b]) for (const i of [0, 2, 1, 2, 3, 1, 1, 2, 0, 1, 3, 2]) { out.push(part.getX(i), part.getY(i)); if (size === 3) out.push(part.getZ(i)); }
    return out;
  };
  blades.setAttribute('position', new THREE.Float32BufferAttribute(join('position', 3), 3));
  blades.setAttribute('uv', new THREE.Float32BufferAttribute(join('uv', 2), 2));
  // Lit from above like the ground it grows from.
  blades.setAttribute('normal', new THREE.Float32BufferAttribute(Array.from({ length: 72 }, (_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  const grassMaterial = new THREE.MeshStandardMaterial({ map: grassTexture(kit, 9), alphaTest: 0.42, roughness: 0.95 });
  grassMaterial.envMapIntensity = 0.5;
  swaying(grassMaterial, 0.2);
  const grassCount = kit.quality === 'high' ? 7000 : kit.quality === 'medium' ? 4000 : 1500;
  const grass = new THREE.InstancedMesh(blades, grassMaterial, grassCount);
  const grassAt: Array<[number, number]> = [];
  while (grassAt.length < grassCount) {
    const x = (rand() * 2 - 1) * 46;
    const z = mix(15, -92, Math.pow(rand(), 1.25));
    if (x > -6.6 && x < 10.4 && z > -5.6 && z < 5.2) continue;
    if (x > 7.2 && x < 9.4 && z > -7.5 && z < -5) continue;
    if (pathAt(x, z) > 0.2 || heightAt(x, z) < LAKE_Y + 0.15 || noise2(x * 0.2 + 50, z * 0.2) < 0.24) continue;
    grassAt.push([x, z]);
  }
  grassAt.forEach(([x, z], i) => {
    turn.setFromAxisAngle(upward, rand() * 6);
    const wide = 0.55 + rand() * 0.6;
    matrix.compose(new THREE.Vector3(x, heightAt(x, z) - 0.05, z), turn, new THREE.Vector3(wide, 0.3 + rand() * 0.45, wide));
    grass.setMatrixAt(i, matrix);
  });
  grass.receiveShadow = true;
  grass.computeBoundingSphere();
  scene.add(grass);

  // ---- path stones and the landing stage -----------------------------------
  const standing: Stander[] = spots.map(([x, z, size]) => ({ x, z, tall: size, wide: size * 1.1 }));
  const batch = new Batch();
  const stone = stuff(grainSurface(kit, 41, 5, 5, 0.6), { roughness: 0.9, bump: 3, tint: 0xa39c90 });
  for (let z = -7.6; z > JETTY.near; z -= 1.15 + rand() * 0.5) {
    const t = smooth(-6, JETTY.near + 2, z);
    const x = mix(8.2, JETTY.x, t) + Math.sin(z * 0.09) * 3.2 * Math.sin(Math.PI * t) + (rand() - 0.5) * 0.5;
    const r = 0.3 + rand() * 0.2;
    batch.add(stone, new THREE.CylinderGeometry(r, r * 1.1, 0.16, 9).scale(1.25, 1, 0.9), x, heightAt(x, z) - 0.015, z, 0, rand() * 6, 0);
  }
  for (let i = 0; i < 26; i += 1) {
    const x = (rand() * 2 - 1) * 60;
    const z = -80 - rand() * 14;
    if (Math.abs(x - JETTY.x) < 2.4) continue;
    const r = 0.3 + rand() * 0.7;
    batch.add(stone, new THREE.IcosahedronGeometry(r, 1).scale(1.3, 0.7, 1), x, heightAt(x, z), z, rand(), rand() * 6, 0);
    standing.push({ x, z, tall: r * 0.8, wide: r * 3.4 });
  }
  const oldWood = stuff(woodSurface(kit, 19, [0.42, 0.36, 0.29], 0.6), { roughness: 0.92, bump: 2 });
  for (let z = JETTY.near; z > JETTY.far; z -= 0.27) batch.add(oldWood, plank(JETTY.half * 2 + rand() * 0.12, 0.06, 0.24, 0.5), JETTY.x, JETTY.y - 0.03 + rand() * 0.012, z);
  for (let z = JETTY.near - 1; z > JETTY.far; z -= 4.3) {
    for (const side of [-1, 1]) batch.add(oldWood, log(4.4, 0.1, 0.5), JETTY.x + side * (JETTY.half + 0.06), JETTY.y - 1.5, z, 0, 0, Math.PI / 2);
  }
  batch.build(scene);

  // ---- falling snow ----------------------------------------------------------
  const flakes = kit.quality === 'low' ? 300 : 900;
  const snowAt = new Float32Array(flakes * 3);
  for (let i = 0; i < flakes; i += 1) snowAt.set([(rand() * 2 - 1) * 34, rand() * 17 - 6, -5 - rand() * 34], i * 3);
  const snowGeometry = new THREE.BufferGeometry();
  const snowPosition = new THREE.BufferAttribute(snowAt, 3).setUsage(THREE.DynamicDrawUsage);
  snowGeometry.setAttribute('position', snowPosition);
  const snowLook = new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.8, depthWrite: false });
  const snow = new THREE.Points(snowGeometry, snowLook);
  snow.frustumCulled = false;
  snow.visible = false;
  scene.add(snow);

  // ---- birds over the water --------------------------------------------------
  const birdMaterial = stuff(strokeSurface(kit, 62, 0.8), { roughness: 0.9, bump: 1, tint: 0x3a3e47 });
  birdMaterial.side = THREE.DoubleSide;
  const birds = Array.from({ length: 7 }, (_, i) => {
    const group = new THREE.Group();
    const wings = [-1, 1].map((side) => {
      const wing = new THREE.BufferGeometry();
      wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.22, side * 1.15, 0, 0.1, 0, 0, 0.24], 3));
      wing.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0.5, 0, 1], 2));
      wing.computeVertexNormals();
      const mesh = new THREE.Mesh(wing, birdMaterial);
      group.add(mesh);
      return mesh;
    });
    scene.add(group);
    return { group, wings, phase: i * 0.41, off: [(i % 3) * 5 - 5, (i % 2) * 2.4, i * 3.2] };
  });

  const tone = new THREE.Color();
  return {
    dress(season) {
      const s = SEASONS[season];
      for (let i = 0; i < landColour.count; i += 1) {
        const x = position[i * 3];
        const y = position[i * 3 + 1];
        const z = position[i * 3 + 2];
        const dry = clamp(noise2(x * 0.06, -z * 0.06) * 1.5 - 0.35, 0, 1);
        const far = smooth(90, 270, Math.hypot(x, z));
        const shore = 1 - smooth(LAKE_Y + 0.1, LAKE_Y + 1.1, y + noise2(x * 0.4, z * 0.4) * 0.4);
        const path = pathAt(x, z) * (1 - s.snow * 0.6);
        const patch = 0.8 + fbm2(x * 0.09 + 70, z * 0.09, 3) * 0.42;
        const c = [0, 1, 2].map((k) => {
          let value = mix(mix(s.grass[k], s.dry[k], dry), s.far[k], far) * patch;
          value = mix(value, [0.34, 0.28, 0.19][k], shore * (1 - s.snow * 0.5));
          return mix(value, [0.27, 0.2, 0.125][k], path * 0.7);
        });
        landColour.setXYZ(i, c[0], c[1], c[2]);
      }
      landColour.needsUpdate = true;
      for (let i = 0; i < grassCount; i += 1) {
        const [x, z] = grassAt[i];
        const dry = clamp(noise2(x * 0.06, -z * 0.06) * 1.5 - 0.35, 0, 1);
        const shade = 1.5 + ((i * 37) % 11) * 0.05;
        grass.setColorAt(i, tone.setRGB(mix(s.grass[0], s.dry[0], dry) * shade, mix(s.grass[1], s.dry[1], dry) * shade, mix(s.grass[2], s.dry[2], dry) * shade));
      }
      if (grass.instanceColor) grass.instanceColor.needsUpdate = true;
      for (let i = 0; i < spots.length; i += 1) {
        const shade = 0.7 + ((i * 53) % 17) / 28;
        tone.set(s.tree).multiplyScalar(shade);
        if (s.snow > 0) tone.lerp(new THREE.Color(0.8, 0.86, 0.95), 0.36);
        wood.setColorAt(i, tone);
      }
      if (wood.instanceColor) wood.instanceColor.needsUpdate = true;
      lakeUniforms.uBank.value.setRGB(s.far[0] * 0.6, s.far[1] * 0.6, s.far[2] * 0.6);
      snow.visible = s.snow > 0;
    },
    standing,
    shadows(on) { wood.castShadow = on; boles.castShadow = on; },
    wooded(x, z, reach) { return spots.some(([sx, sz]) => Math.hypot(sx - x, sz - z) < reach); },
    update(dt, clock, light, camera, rain) {
      skyUniforms.uTime.value = clock;
      wind.value.set(clock, kit.reducedMotion ? 0.25 : 1 + rain * 0.9);
      sky.position.copy(camera.position);
      lakeUniforms.uHaze.value.copy(light.horizon);
      lakeUniforms.uFog.value = light.fog;
      lakeUniforms.uRain.value = rain;
      snowLook.size = 0.06 + rain * 0.07;
      snowLook.opacity = 0.65 + rain * 0.35;
      if (snow.visible) {
        for (let i = 0; i < flakes; i += 1) {
          let y = snowAt[i * 3 + 1] - dt * (0.55 + (i % 7) * 0.07) * (1 + rain * 1.2);
          if (y < -7) y = 11;
          snowAt[i * 3 + 1] = y;
          snowAt[i * 3] += Math.sin(clock * 0.7 + i) * dt * 0.24;
        }
        snowPosition.needsUpdate = true;
      }
      for (const bird of birds) {
        const a = clock * 0.055 + bird.phase * 0.12;
        const wide = 62 + Math.sin(clock * 0.03) * 16;
        bird.group.position.set(Math.sin(a) * wide + bird.off[0], 17 + bird.off[1] + Math.sin(clock * 0.21 + bird.phase) * 2.4, -128 + Math.cos(a) * 40 + bird.off[2]);
        bird.group.rotation.set(0, a + Math.PI / 2, 0.16);
        // A few beats, then a glide.
        const beat = Math.max(0, Math.sin(clock * 0.9 + bird.phase * 3)) * Math.sin(clock * 9 + bird.phase * 5) * 0.62 + 0.12;
        bird.wings[0].rotation.z = -beat;
        bird.wings[1].rotation.z = beat;
      }
    },
    keepIn(at) {
      const side = at.x - JETTY.x;
      if (at.z < JETTY.near && Math.abs(side) < JETTY.half + 0.3) {
        // On the landing stage: its edges hold.
        at.x = JETTY.x + clamp(side, -JETTY.half + 0.22, JETTY.half - 0.22);
        at.z = Math.max(JETTY.far + 0.45, at.z);
        return;
      }
      at.x = clamp(at.x, -46, 46);
      at.z = Math.min(14, at.z);
      // Step back up the bank until the ground is dry.
      for (let i = 0; i < 60 && heightAt(at.x, at.z) < LAKE_Y + 0.3; i += 1) at.z += 0.1;
      for (const [x, z, size] of spots) {
        const near = 0.28 + size * 0.03;
        const dx = at.x - x;
        const dz = at.z - z;
        const d = Math.hypot(dx, dz);
        if (d < near && d > 0.001) { at.x += (dx / d) * (near - d); at.z += (dz / d) * (near - d); }
      }
    },
  };
}

/** The height a walker stands at outdoors. */
export function footing(x: number, z: number): number {
  const ground = heightAt(x, z);
  if (z < JETTY.near + 0.6 && z > JETTY.far - 0.2 && Math.abs(x - JETTY.x) < JETTY.half + 0.1) return Math.max(ground, JETTY.y);
  return ground;
}
