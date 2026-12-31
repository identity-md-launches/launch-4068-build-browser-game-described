// What the game draws over the view: a small aiming ring, a word about what is
// under it, and a card with the brush in hand and the colour on it. Everything
// is placed inside the room the kit reports as free.
import type { HudLayout } from '../platform/kit/types';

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
}

const FACE = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const INK = '#f6ead2';
const BACK = 'rgba(33, 22, 14, 0.72)';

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
  let cardBottom = -1;
  if (roomH > cardH + 16) {
    cardBottom = cardY + cardH;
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
  const meets = cardBottom > 0 && x < cardX + cardW + 8 && y < cardBottom + 6 && y + h > cardY - 6;
  if (meets) y = big ? cardY - h - 8 : cardBottom + 8;
  if (y + h > free.bottom) return;
  ctx.fillStyle = BACK;
  rounded(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  lines.forEach((line, i) => ctx.fillText(line, x + w / 2, y + 17 + i * 20));
}
