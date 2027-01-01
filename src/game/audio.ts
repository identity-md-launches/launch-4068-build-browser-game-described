// Every sound is made here from oscillators and noise: the fire, the wind and
// the birds, slow plucked chords, and an answer for each thing the player does.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'dab' | 'knife' | 'load' | 'wash' | 'pick' | 'grow' | 'cloud' | 'mountain' | 'cabin' | 'sky' | 'acorn' | 'squirrel' | 'log' | 'door' | 'hum' | 'hang' | 'step' | 'grass' | 'plank' | 'petal' | 'grind' | 'plant' | 'pour' | 'gift' | 'oak' | 'aim' | 'bow';

export interface SoundState {
  fire: number; outdoors: number; water: number; dusk: number; rain: number;
  /** 1 while the kettle sings. */
  kettle: number;
  /** Which side the fire and the lake are heard from, -1 left to 1 right. */
  firePan: number; lakePan: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
}

const note = (n: number): number => 130.81 * Math.pow(2, n / 12);
// C, A minor, F, G, with the added notes that make them easy to sit with.
const CHORDS: number[][] = [[0, 7, 14, 16], [-3, 4, 12, 16], [-7, 5, 9, 16], [-5, 2, 11, 14]];
const SONG: number[][] = [[12, 16, 19, 23, 26], [12, 16, 19, 21, 24], [9, 12, 17, 21, 24], [11, 14, 19, 21, 26]];

/** Steps of 0.4 seconds in one chord. */
const STEPS = 24;
/** The picking hand: which string of the chord (0 is the bass) falls on which step. */
const PICKING: Array<[number, number]> = [[0, 0], [3, 2], [6, 3], [8, 4], [12, 1], [15, 3], [18, 2], [21, 4]];
/** The tune, written for this game: [step, note] for each chord. Two verses, with room to breathe between them. */
const VERSES: Array<Array<Array<[number, number]>>> = [
  [[[0, 28], [3, 26], [6, 24], [12, 19], [18, 24]], [[0, 28], [6, 26], [9, 24], [15, 21]], [[0, 21], [6, 24], [9, 21], [12, 19], [18, 17]], [[0, 19], [6, 23], [12, 26], [18, 23]]],
  [[[3, 19], [6, 24], [9, 28], [12, 31], [18, 28]], [[0, 28], [6, 24], [12, 21], [18, 24]], [[0, 24], [6, 29], [9, 28], [12, 24], [18, 21]], [[0, 26], [6, 23], [12, 19]]],
];

export function createSound(kit: Kit): Sound {
  const { ctx } = kit.audio;
  // Everything meets here, so a busy moment is held together instead of breaking up.
  const out = ctx.createDynamicsCompressor();
  out.threshold.value = -16;
  out.ratio.value = 3.5;
  out.attack.value = 0.008;
  out.release.value = 0.25;
  out.connect(kit.audio.out);
  const dry = ctx.createGain();
  dry.connect(out);
  const seconds = 2.4;
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3.4);
  }
  const room = ctx.createConvolver();
  room.buffer = impulse;
  const send = ctx.createGain();
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  send.connect(room).connect(wet).connect(out);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const values = noise.getChannelData(0);
  for (let i = 0; i < values.length; i += 1) values[i] = Math.random() * 2 - 1;
  const hearthSide = ctx.createStereoPanner();
  hearthSide.connect(dry);
  const lakeSide = ctx.createStereoPanner();
  lakeSide.connect(dry);
  const bed = (kind: BiquadFilterType, frequency: number, q: number, into: AudioNode = dry): { filter: BiquadFilterNode; gain: GainNode } => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(filter).connect(gain).connect(into);
    source.start(0, Math.random());
    return { filter, gain };
  };
  const wind = bed('bandpass', 460, 0.6);
  const hearth = bed('lowpass', 210, 0.3, hearthSide);
  const lake = bed('bandpass', 900, 0.5, lakeSide);
  const shower = bed('bandpass', 1300, 0.25);
  const roof = bed('lowpass', 420, 0.4);
  // The kettle: a breath of steam and a thin wavering note.
  const steam = bed('highpass', 3600, 0.4, hearthSide);
  const whistle = ctx.createOscillator();
  const waver = ctx.createOscillator();
  const waverDepth = ctx.createGain();
  const whistleGain = ctx.createGain();
  whistle.frequency.value = 1174;
  waver.frequency.value = 5.2;
  waverDepth.gain.value = 9;
  whistleGain.gain.value = 0;
  waver.connect(waverDepth).connect(whistle.frequency);
  whistle.connect(whistleGain).connect(hearthSide);
  whistle.start();
  waver.start();

  const pad = ctx.createBiquadFilter();
  pad.type = 'lowpass';
  pad.frequency.value = 520;
  const padGain = ctx.createGain();
  padGain.gain.value = 0.01;
  pad.connect(padGain).connect(dry);
  padGain.connect(send);
  const voices = CHORDS[0].map((n) => [-4, 5].map((cents) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = note(n);
    osc.detune.value = cents;
    osc.connect(pad);
    osc.start();
    return osc;
  }));

  const tone = (type: OscillatorType, from: number, to: number, start: number, length: number, peak: number, echo: number, attack = 0.006, side = 0) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    if (to !== from) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain);
    if (side === 0) gain.connect(dry);
    else { const place = ctx.createStereoPanner(); place.pan.value = side; gain.connect(place).connect(dry); }
    if (echo > 0) { const e = ctx.createGain(); e.gain.value = echo; gain.connect(e).connect(send); }
    osc.start(start);
    osc.stop(start + length + 0.05);
  };
  const hush = (kind: BiquadFilterType, from: number, to: number, start: number, length: number, peak: number, attack = 0.01, q = 0.8, into: AudioNode = dry) => {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = kind;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(from, start);
    if (to !== from) filter.frequency.exponentialRampToValueAtTime(to, start + length);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(peak, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    source.connect(filter).connect(gain).connect(into);
    source.start(start, Math.random());
    source.stop(start + length + 0.05);
  };
  /** A soft plucked string. */
  const pluck = (n: number, start: number, peak: number) => {
    const f = note(n);
    tone('triangle', f, f, start, 2.2, peak, 0.7, 0.004);
    tone('sine', f * 2, f * 2, start, 1.1, peak * 0.4, 0.5, 0.003);
    tone('sine', f * 3.01, f * 3.01, start, 0.35, peak * 0.14, 0.2, 0.002);
  };

  /** The tune is hummed on something like a wooden flute: soft at the front, a little breath in it. */
  const flute = (n: number, start: number, length: number, peak: number) => {
    tone('sine', note(n), note(n), start, length, peak, 0.9, 0.09);
    tone('triangle', note(n) * 1.002, note(n) * 1.002, start, length * 0.8, peak * 0.3, 0.6, 0.12);
    hush('bandpass', note(n) * 2, note(n) * 2, start, length * 0.4, peak * 0.22, 0.06, 5);
  };

  let clock = 0;
  let bar = -1;
  let duckAt = 0;
  let chord = 0;
  let chordAt = 0;
  let step = 0;
  let stepAt = 0;
  let crackleAt = 0;
  let birdAt = 0;
  let cricketAt = 0;
  let dripAt = 0;
  let owlAt = 0;
  return {
    update(dt, state) {
      clock += dt;
      const now = ctx.currentTime;
      wind.filter.frequency.setTargetAtTime(430 + Math.sin(clock * 0.13) * 150 + Math.sin(clock * 0.41) * 70, now, 0.5);
      wind.gain.gain.setTargetAtTime((0.045 + state.outdoors * 0.13) * (1 + 0.4 * Math.sin(clock * 0.23)), now, 0.5);
      hearth.gain.gain.setTargetAtTime(state.fire * 0.3, now, 0.4);
      lake.gain.gain.setTargetAtTime(state.water * 0.1 * (1 + 0.7 * Math.sin(clock * 0.9)), now, 0.4);
      // Rain is a hiss outdoors and a soft drumming on the shingles indoors.
      shower.filter.frequency.setTargetAtTime(900 + state.outdoors * 1500, now, 0.4);
      shower.gain.gain.setTargetAtTime(state.rain * (0.05 + state.outdoors * 0.09), now, 0.8);
      roof.gain.gain.setTargetAtTime(state.rain * 0.38 * (1 - state.outdoors), now, 0.8);
      // The held chord breathes in and out under everything, and thins when it rains.
      padGain.gain.setTargetAtTime((0.0095 + 0.005 * Math.sin(clock * 0.33)) * (1 - state.rain * 0.45), now, 0.6);
      steam.gain.gain.setTargetAtTime(state.kettle * 0.012, now, 0.8);
      whistleGain.gain.setTargetAtTime(state.kettle * (0.0035 + 0.002 * Math.sin(clock * 0.7)), now, 0.8);
      hearthSide.pan.setTargetAtTime(state.firePan, now, 0.12);
      lakeSide.pan.setTargetAtTime(state.lakePan, now, 0.12);
      if (now >= chordAt) {
        // The next chord follows on the beat; after a long gap it simply begins again.
        chordAt = (chordAt < now - 1 ? now : chordAt) + STEPS * 0.4;
        bar += 1;
        step = 0;
        stepAt = now;
        chord = bar % CHORDS.length;
        voices.forEach((pair, v) => pair.forEach((osc) => osc.frequency.setTargetAtTime(note(CHORDS[chord][v]), now, 0.9)));
        pad.frequency.setTargetAtTime(560 - state.dusk * 160, now, 2);
      }
      // A slow finger-picked figure under a tune that comes, rests, and comes back changed.
      const turn = Math.floor(bar / CHORDS.length) % 4;
      while (step < STEPS && stepAt < now + 0.15) {
        for (const [at, string] of PICKING) {
          // Between the verses, and towards evening, some strings are left alone.
          if (at !== step || (at > 0 && Math.random() < 0.12 + (turn % 2) * 0.22 + state.dusk * 0.2)) continue;
          pluck(string === 0 ? CHORDS[chord][0] : SONG[chord][string], stepAt + Math.random() * 0.018, string === 0 ? 0.05 : 0.026 + Math.random() * 0.012);
        }
        if (turn % 2 === 0) {
          const line = VERSES[turn / 2][chord];
          line.forEach(([at, n], i) => {
            if (at !== step) return;
            const next = i + 1 < line.length ? line[i + 1][0] : STEPS;
            flute(n, stepAt + 0.02, Math.min(2.6, (next - at) * 0.4 + 0.35), 0.026);
          });
        }
        step += 1;
        stepAt += 0.4;
      }
      if (crackleAt < now - 1) crackleAt = now;
      while (crackleAt < now + 0.1) {
        if (state.fire > 0.04) hush('highpass', 1500 + Math.random() * 3000, 1500, crackleAt, 0.02 + Math.random() * 0.04, state.fire * (0.03 + Math.random() * 0.1), 0.002, 0.8, hearthSide);
        crackleAt += 0.05 + Math.random() * 0.32;
      }
      if (birdAt < now - 1) birdAt = now + 1;
      while (birdAt < now + 0.1) {
        const loud = (0.008 + state.outdoors * 0.026) * (1 - state.dusk) * (1 - state.rain * 0.85);
        const base = 2300 + Math.random() * 1500;
        const calls = 2 + Math.floor(Math.random() * 4);
        const side = Math.random() * 1.6 - 0.8 || 0.1;
        if (loud > 0.002) for (let i = 0; i < calls; i += 1) tone('sine', base * (1 + (i % 2) * 0.16), base * (0.86 + Math.random() * 0.3), birdAt + i * 0.14, 0.1, loud, 0.9, 0.012, side);
        birdAt += 2.4 + Math.random() * 6;
      }
      if (dripAt < now - 1) dripAt = now;
      while (dripAt < now + 0.1) {
        if (state.rain > 0.1) tone('sine', 900 + Math.random() * 900, 500, dripAt, 0.04, state.rain * (0.006 + Math.random() * 0.012), 0.3, 0.002);
        dripAt += 0.05 + Math.random() * 0.13;
      }
      if (duckAt < now - 1) duckAt = now + 3;
      while (duckAt < now + 0.1) {
        const loud = state.water * 0.03 * (1 - state.dusk);
        if (loud > 0.004) for (let i = 0; i < 3; i += 1) hush('bandpass', 1150, 760, duckAt + i * 0.21, 0.13, loud * 2.2, 0.02, 7, lakeSide);
        duckAt += 7 + Math.random() * 10;
      }
      if (owlAt < now - 1) owlAt = now + 4;
      while (owlAt < now + 0.1) {
        if (state.dusk > 0.6) [0, 0.42, 0.62].forEach((gap, i) => tone('sine', i === 0 ? 410 : 390, 355, owlAt + gap, i === 0 ? 0.3 : 0.2, 0.012 + state.outdoors * 0.012, 0.9, 0.05));
        owlAt += 9 + Math.random() * 9;
      }
      if (cricketAt < now - 1) cricketAt = now;
      while (cricketAt < now + 0.1) {
        const loud = state.dusk * (0.004 + state.outdoors * 0.01);
        if (loud > 0.001) for (let i = 0; i < 3; i += 1) tone('sine', 4300, 4250, cricketAt + i * 0.055, 0.045, loud, 0.1, 0.008);
        cricketAt += 0.62 + Math.random() * 0.3;
      }
    },
    play(name) {
      const now = ctx.currentTime + 0.004;
      const song = SONG[chord];
      const any = (): number => song[Math.floor(Math.random() * song.length)];
      if (name === 'dab') {
        hush('bandpass', 1900 + Math.random() * 700, 900, now, 0.13, 0.13, 0.012, 0.7);
        tone('sine', 190, 120, now, 0.07, 0.06, 0);
      } else if (name === 'knife') {
        hush('highpass', 2600, 5200, now, 0.24, 0.09, 0.05);
        hush('bandpass', 700, 420, now, 0.2, 0.09, 0.03);
      } else if (name === 'load') {
        hush('lowpass', 900, 380, now, 0.16, 0.16, 0.03);
        tone('sine', 240, 170, now + 0.02, 0.1, 0.05, 0.1);
      } else if (name === 'wash') {
        for (let i = 0; i < 6; i += 1) { hush('bandpass', 700 + Math.random() * 900, 500, now + i * 0.09, 0.14, 0.1, 0.03, 2.4); tone('sine', 420 + Math.random() * 420, 900, now + i * 0.09, 0.06, 0.03, 0.2); }
        for (let i = 0; i < 9; i += 1) tone('square', 170 + (i % 2) * 40, 110, now + 0.72 + i * 0.062, 0.035, 0.035, 0.15, 0.002);
      } else if (name === 'pick') {
        tone('triangle', 620, 520, now, 0.07, 0.08, 0.2, 0.002);
        tone('triangle', 930, 800, now + 0.05, 0.06, 0.05, 0.2, 0.002);
      } else if (name === 'grow') {
        const n = any();
        pluck(n + 12, now + 0.05, 0.05);
        pluck(n + 19, now + 0.19, 0.03);
      } else if (name === 'cloud') {
        hush('bandpass', 500, 1500, now, 0.9, 0.05, 0.4);
        [0, 7, 12].forEach((n, i) => tone('sine', note(song[0] + n + 12), note(song[0] + n + 12), now + i * 0.12, 1.8, 0.022, 0.9, 0.25));
      } else if (name === 'mountain') {
        tone('sine', 62, 41, now, 1.7, 0.24, 0.3, 0.2);
        hush('lowpass', 260, 90, now, 1.6, 0.22, 0.25);
        [0, 7, 12, 16].forEach((n, i) => pluck(n, now + 0.3 + i * 0.13, 0.05));
      } else if (name === 'cabin') {
        for (let i = 0; i < 4; i += 1) tone('square', 210, 150, now + i * 0.13, 0.05, 0.05, 0.3, 0.002);
        [12, 16, 19].forEach((n, i) => pluck(n, now + 0.6 + i * 0.12, 0.045));
      } else if (name === 'sky') {
        song.forEach((n, i) => tone('sine', note(n + 12), note(n + 12), now + i * 0.13, 2.4, 0.02, 1, 0.35));
        hush('bandpass', 700, 2200, now, 1.2, 0.03, 0.5);
      } else if (name === 'acorn') {
        tone('triangle', 780, 540, now, 0.09, 0.1, 0.2, 0.002);
        pluck(any() + 12, now + 0.05, 0.04);
      } else if (name === 'squirrel') {
        for (let i = 0; i < 5; i += 1) tone('square', 2100 + Math.random() * 500, 1500, now + i * 0.075, 0.045, 0.026, 0.4, 0.004);
        pluck(any() + 12, now + 0.4, 0.05);
        pluck(any() + 12, now + 0.55, 0.04);
      } else if (name === 'log') {
        tone('triangle', 170, 90, now, 0.16, 0.24, 0.3, 0.003);
        tone('triangle', 130, 80, now + 0.13, 0.12, 0.14, 0.3, 0.003);
        hush('lowpass', 1600, 300, now + 0.08, 0.9, 0.22, 0.06);
      } else if (name === 'door') {
        tone('sawtooth', 150, 215, now, 0.5, 0.014, 0.4, 0.12);
        tone('triangle', 120, 80, now + 0.02, 0.1, 0.12, 0.3, 0.003);
      } else if (name === 'hum') {
        // A low, wordless murmur under a caption.
        [0, 3, 2, -2].forEach((n, i) => tone('sine', 108 * Math.pow(2, n / 12), 104 * Math.pow(2, n / 12), now + i * 0.21, 0.22, 0.045, 0.35, 0.05));
      } else if (name === 'hang') {
        tone('triangle', 210, 140, now, 0.08, 0.2, 0.3, 0.002);
        tone('triangle', 210, 140, now + 0.22, 0.08, 0.2, 0.3, 0.002);
        [0, 7, 12, 16, 19, 24].forEach((n, i) => pluck(n, now + 0.5 + i * 0.16, 0.06));
      } else if (name === 'petal') {
        hush('highpass', 2600, 4800, now, 0.12, 0.07, 0.02);
        tone('triangle', 520, 760, now, 0.08, 0.06, 0.2, 0.004);
        [0, 1].forEach((i) => pluck(any() + 12, now + 0.05 + i * 0.09, 0.034));
      } else if (name === 'grind') {
        for (let i = 0; i < 7; i += 1) hush('bandpass', 760 + (i % 2) * 340, 520, now + i * 0.19, 0.17, 0.1, 0.05, 1.6);
        tone('triangle', 330, 300, now, 0.06, 0.06, 0.2, 0.002);
        [0, 7, 12].forEach((n, i) => pluck(song[0] + n, now + 1.05 + i * 0.1, 0.045));
      } else if (name === 'plant') {
        hush('lowpass', 700, 200, now, 0.2, 0.2, 0.02);
        tone('sine', 140, 82, now + 0.02, 0.16, 0.16, 0.1, 0.004);
        [0, 7, 12, 19].forEach((n, i) => pluck(song[0] + n, now + 0.25 + i * 0.12, 0.04));
      } else if (name === 'pour') {
        for (let i = 0; i < 12; i += 1) tone('sine', 360 + i * 46 + Math.random() * 90, 520 + i * 56, now + i * 0.065, 0.07, 0.03, 0.2, 0.01);
        hush('bandpass', 900, 1900, now, 0.85, 0.05, 0.08, 1.4);
        tone('triangle', 1250, 1210, now + 0.92, 0.14, 0.04, 0.3, 0.002);
      } else if (name === 'gift') {
        for (let i = 0; i < 4; i += 1) tone('square', 1900 + Math.random() * 500, 1400, now + i * 0.08, 0.045, 0.022, 0.4, 0.004);
        [12, 16, 19].forEach((n, i) => pluck(n, now + 0.38 + i * 0.1, 0.045));
      } else if (name === 'oak') {
        hush('bandpass', 1200, 2600, now, 1.1, 0.05, 0.4);
        [0, 4, 7, 12, 16].forEach((n, i) => pluck(n + 12, now + i * 0.14, 0.045));
      } else if (name === 'aim') {
        [0, 7, 12, 16, 19, 24].forEach((n, i) => pluck(CHORDS[chord][0] + 12 + n, now + 0.1 + i * 0.085, 0.055));
        tone('sine', note(CHORDS[chord][0] + 24), note(CHORDS[chord][0] + 24), now + 0.6, 2.6, 0.03, 1, 0.3);
      } else if (name === 'bow') {
        [0, 2, 4, 7, 9, 12, 14, 16].forEach((n, i) => tone('sine', note(n + 24), note(n + 24), now + i * 0.11, 1.9, 0.016, 1, 0.12));
      } else if (name === 'plank') {
        tone('triangle', 104 + Math.random() * 22, 66, now, 0.09, 0.09, 0.2, 0.003);
      } else if (name === 'grass') {
        hush('bandpass', 2400 + Math.random() * 900, 1300, now, 0.13, 0.034, 0.03, 0.6);
      } else {
        tone('triangle', 86 + Math.random() * 18, 60, now, 0.08, 0.1, 0.12, 0.003);
        hush('lowpass', 500, 200, now, 0.06, 0.04);
      }
    },
  };
}
