// What the game draws over the view: a small aiming ring, a word about what is
// under it, and a card with the brush in hand and the colour on it. Everything
// is placed inside the room the kit reports as free.
import type { HudLayout } from '../platform/kit/types';
import type { AimRow } from './hours';

export interface OverlayState {
  prompt: string;
  /** 0 to 1 while something is being held down. */
  hold: number;
  /** Something can be done with what is under the ring. */
  live: boolean;
  /** Ring colour when aiming at the canvas, or empty. */
  wet: string;
  tool: string;
  paints: string;
  mix: string;
  parts: Array<{ tone: string; share: number }>;
  /** The time of day in words, and how each aim stands. */
  part: string;
  aims: AimRow[];
  /** The aim that has just been met, or empty, and how strongly to show it. */
  news: string;
  newsGlow: number;
}

const FACE = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const INK = '#f6ead2';
const BACK = 'rgba(33, 22, 14, 0.72)';

const GOLD = '#ffc46b';

interface Box { x: number; y: number; w: number; h: number }
const meets = (a: Box, b: Box, gap: number): boolean => a.x < b.x + b.w + gap && a.x + a.w + gap > b.x && a.y < b.y + b.h + gap && a.y + a.h + gap > b.y;

function tick(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x - size * 0.5, y);
  ctx.lineTo(x - size * 0.12, y + size * 0.36);
  ctx.lineTo(x + size * 0.5, y - size * 0.4);
  ctx.stroke();
}

/** The aims as a list, each on its own line with its count. */
function aimList(ctx: CanvasRenderingContext2D, x: number, y: number, state: OverlayState): Box {
  const row = 22;
  const title = `${state.part}. Aims for today`;
  ctx.font = `600 14px ${FACE}`;
  let w = ctx.measureText(title).width + 24;
  for (const aim of state.aims) w = Math.max(w, ctx.measureText(aim.name).width + ctx.measureText(aim.count).width + 60);
  w = Math.ceil(w);
  const h = 34 + state.aims.length * row;
  ctx.fillStyle = BACK;
  rounded(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.fillStyle = INK;
  ctx.font = `600 14px ${FACE}`;
  ctx.fillText(title, x + 12, y + 17);
  state.aims.forEach((aim, i) => {
    const at = y + 39 + i * row;
    if (aim.glow > 0) {
      // A light wash and a gold edge: a stronger fill would lose the words over snow.
      ctx.fillStyle = `rgba(255, 196, 107, ${aim.glow * 0.14})`;
      ctx.strokeStyle = `rgba(255, 196, 107, ${aim.glow})`;
      ctx.lineWidth = 1.5;
      rounded(ctx, x + 5, at - 11, w - 10, row, 6);
      ctx.fill();
      ctx.stroke();
    }
    if (aim.met) tick(ctx, x + 18, at - 1, 11);
    else {
      ctx.strokeStyle = 'rgba(246, 234, 210, 0.75)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x + 18, at - 1, 5, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = INK;
    ctx.font = `400 14px ${FACE}`;
    ctx.textAlign = 'left';
    ctx.fillText(aim.name, x + 33, at);
    ctx.textAlign = 'right';
    ctx.font = `600 14px ${FACE}`;
    ctx.fillText(aim.count, x + w - 12, at);
  });
  return { x, y, w, h };
}

/** The same aims in a few short lines, for a phone. */
function aimChips(ctx: CanvasRenderingContext2D, x: number, y: number, room: number, state: OverlayState): Box {
  const row = 21;
  ctx.font = `500 14px ${FACE}`;
  const wide = (aim: AimRow): number => ctx.measureText(`${aim.short} ${aim.count}`).width + (aim.met ? 18 : 0);
  const lines: AimRow[][] = [[]];
  let used = 0;
  let widest = 0;
  for (const aim of state.aims) {
    const w = wide(aim) + 14;
    if (used + w > room - 6 && used > 0) { lines.push([]); used = 0; }
    lines[lines.length - 1].push(aim);
    used += w;
    widest = Math.max(widest, used);
  }
  const box = { x, y, w: Math.min(room, widest + 6), h: lines.length * row + 10 };
  ctx.fillStyle = BACK;
  rounded(ctx, box.x, box.y, box.w, box.h, 10);
  ctx.fill();
  ctx.textAlign = 'left';
  lines.forEach((line, i) => {
    let at = x + 10;
    const cy = y + 16 + i * row;
    for (const aim of line) {
      const w = wide(aim);
      if (aim.glow > 0) {
        ctx.fillStyle = `rgba(255, 196, 107, ${aim.glow * 0.14})`;
        ctx.strokeStyle = `rgba(255, 196, 107, ${aim.glow})`;
        ctx.lineWidth = 1.5;
        rounded(ctx, at - 5, cy - 10, w + 10, 20, 6);
        ctx.fill();
        ctx.stroke();
      }
      if (aim.met) tick(ctx, at + 6, cy - 1, 10);
      ctx.fillStyle = INK;
      ctx.fillText(`${aim.short} ${aim.count}`, at + (aim.met ? 18 : 0), cy);
      at += w + 14;
    }
  });
  return box;
}

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function clearOverlay(canvas: HTMLCanvasElement): void {
  canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, state: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const { free, shape } = layout;
  const cx = layout.width / 2;
  const cy = layout.height / 2;

  // The ring, always at the centre of the view.
  const r = state.live ? 11 : 4;
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(20, 14, 8, 0.45)';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = state.live ? '#fff6e2' : 'rgba(255, 246, 226, 0.75)';
  ctx.stroke();
  if (state.wet) {
    ctx.fillStyle = state.wet;
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  if (state.hold > 0) {
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#ffc46b';
    ctx.beginPath();
    ctx.arc(cx, cy, 20, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, state.hold));
    ctx.stroke();
  }

  const margin = shape === 'wide' ? 20 : 12;
  const roomW = free.right - free.left - margin * 2;
  const roomH = free.bottom - free.top;
  if (roomW < 90 || roomH < 40) return;
  ctx.textBaseline = 'middle';

  // The card with the brush.
  const big = shape === 'wide';
  const cardH = big ? 58 : 48;
  ctx.font = `600 ${big ? 16 : 15}px ${FACE}`;
  const nameW = ctx.measureText(state.tool).width;
  ctx.font = `400 14px ${FACE}`;
  const paintsW = ctx.measureText(state.paints).width;
  const cardW = Math.min(roomW, cardH + Math.max(nameW, paintsW) + 18);
  const cardX = free.left + margin;
  const cardY = big ? free.bottom - cardH - 10 : free.top + 8;
  const taken: Box[] = [];
  if (roomH > cardH + 16) {
    taken.push({ x: cardX, y: cardY, w: cardW, h: cardH });
    ctx.fillStyle = BACK;
    rounded(ctx, cardX, cardY, cardW, cardH, 12);
    ctx.fill();
    const sx = cardX + cardH / 2;
    const sy = cardY + cardH / 2;
    const sr = cardH / 2 - 9;
    ctx.fillStyle = state.mix;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
    // Around the swatch, a band for each paint in the mix.
    let from = -Math.PI / 2;
    ctx.lineWidth = 4;
    for (const part of state.parts) {
      const to = from + part.share * Math.PI * 2;
      ctx.strokeStyle = part.tone;
      ctx.beginPath();
      ctx.arc(sx, sy, sr + 3, from, to);
      ctx.stroke();
      from = to;
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(cardX, cardY, cardW - 6, cardH);
    ctx.clip();
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.font = `600 ${big ? 16 : 15}px ${FACE}`;
    ctx.fillText(state.tool, cardX + cardH + 2, cardY + cardH * 0.34);
    ctx.font = `400 14px ${FACE}`;
    ctx.fillText(state.paints, cardX + cardH + 2, cardY + cardH * 0.69);
    ctx.restore();
  }

  // The aims: a list where there is room, a few words each where there is not.
  if (big && roomH > cardH + 190 && roomW > 420) taken.push(aimList(ctx, free.left + margin, free.top + 12, state));
  else if (shape === 'short') taken.push(aimChips(ctx, cardX + cardW + 8, cardY, Math.max(150, free.right - margin - cardX - cardW - 8), state));
  else taken.push(aimChips(ctx, free.left + margin, big ? free.top + 12 : cardY + cardH + 8, roomW, state));

  // The aim that has just been met, a hand's breadth above the ring.
  if (state.news && state.newsGlow > 0) {
    ctx.font = `600 16px ${FACE}`;
    const w = ctx.measureText(state.news).width + 52;
    const h = 38;
    const box = { x: Math.max(free.left + margin, Math.min(free.right - margin - w, cx - w / 2)), y: cy - (big ? 118 : 74), w, h };
    for (const other of taken) if (meets(box, other, 6)) box.y = other.y + other.h + 8;
    if (box.y + h < cy - 14) {
      ctx.globalAlpha = Math.min(1, state.newsGlow * 3);
      ctx.fillStyle = 'rgba(33, 22, 14, 0.86)';
      rounded(ctx, box.x, box.y, w, h, h / 2);
      ctx.fill();
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      tick(ctx, box.x + 22, box.y + h / 2 - 1, 13);
      ctx.fillStyle = INK;
      ctx.textAlign = 'left';
      ctx.fillText(state.news, box.x + 37, box.y + h / 2 + 1);
      ctx.globalAlpha = 1;
    }
  }

  // What is under the ring, just below it, or above it where the room runs out.
  if (!state.prompt) return;
  ctx.font = `500 ${big ? 16 : 15}px ${FACE}`;
  // Two lines on a narrow phone rather than a cut sentence.
  const lines = [state.prompt];
  if (ctx.measureText(state.prompt).width > roomW - 24) {
    const at = state.prompt.lastIndexOf(' ', Math.ceil(state.prompt.length * 0.56));
    lines[0] = state.prompt.slice(0, at);
    lines.push(state.prompt.slice(at + 1));
  }
  const w = Math.min(roomW, Math.max(...lines.map((line) => ctx.measureText(line).width)) + 24);
  const h = 12 + lines.length * 20;
  const x = Math.max(free.left + margin, Math.min(free.right - margin - w, cx - w / 2));
  let y = cy + 28;
  if (y + h > free.bottom - 6) y = cy - 28 - h;
  if (y < free.top + 4) return;
  for (const other of taken) if (meets({ x, y, w, h }, other, 6)) y = other.y > cy ? other.y - h - 8 : other.y + other.h + 8;
  if (y + h > free.bottom) return;
  ctx.fillStyle = BACK;
  rounded(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  lines.forEach((line, i) => ctx.fillText(line, x + w / 2, y + 17 + i * 20));
}
