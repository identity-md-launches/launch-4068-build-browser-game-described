// The shape of a day: how long it lasts, what the clock says, when the shower
// comes over, and the small aims that give the hours something to lean towards.
import { smooth } from './noise';

/** Seconds of the closing scene: the valley at dusk, then the picture on the wall. */
export const EVENING = 14;
/** The two lengths a day can have. With the evening they come to six minutes, and just under eight. */
export const LENGTHS = { short: 360 - EVENING, long: 474 - EVENING };
/** Nobody can hang the picture before this many seconds, so a day is never cut short of five minutes. */
export const HANG_FROM = 300;

/** 0 is seven in the morning, 1 is seven in the evening. Told in steps of ten minutes. */
export function clockText(day: number): string {
  const minutes = 420 + Math.floor(Math.min(1, day) * 72) * 10;
  const hour = Math.floor(minutes / 60);
  return `${((hour + 11) % 12) + 1}:${String(minutes % 60).padStart(2, '0')} ${hour < 12 ? 'am' : 'pm'}`;
}

export function partOfDay(day: number, snowy: boolean): string {
  if (day < 0.2) return 'Early morning';
  if (day < 0.42) return 'Morning';
  if (day < 0.545) return snowy ? 'Snow flurry' : 'Midday shower';
  if (day < 0.72) return 'Afternoon';
  if (day < 0.9) return 'Golden hour';
  return 'Sunset';
}

/** How hard it rains (or snows) and how bright the rainbow after it is. */
export function weatherAt(day: number, snowy: boolean): { rain: number; bow: number } {
  const rain = smooth(0.415, 0.45, day) * (1 - smooth(0.51, 0.55, day));
  return { rain, bow: snowy ? 0 : smooth(0.52, 0.56, day) * (1 - smooth(0.67, 0.74, day)) };
}

export type AimId = 'valley' | 'kinds' | 'petal' | 'oaks' | 'company';
export interface Aim { id: AimId; name: string; short: string; goal: number }

/** Five aims for the day. Every one is optional, and nothing is lost by leaving it. */
export const AIMS: Aim[] = [
  { id: 'valley', name: 'Fill the valley', short: 'Valley', goal: 12 },
  { id: 'kinds', name: 'Paint with every brush', short: 'Brushes', goal: 5 },
  { id: 'petal', name: 'Paint with petal colours', short: 'Petal paint', goal: 3 },
  { id: 'oaks', name: 'Plant acorns', short: 'Oaks', goal: 2 },
  { id: 'company', name: 'Feed squirrel, share tea', short: 'Company', goal: 2 },
];

export interface AimRow { name: string; short: string; count: string; met: boolean; glow: number }

/** Keeps count of the aims and says, once, when each is met. */
export class Aims {
  private readonly counts = new Map<AimId, number>();
  private readonly metAt = new Map<AimId, number>();
  private clock = 0;

  clear(): void {
    this.counts.clear();
    this.metAt.clear();
    this.clock = 0;
  }

  get met(): number { return this.metAt.size; }

  count(id: AimId): number { return this.counts.get(id) ?? 0; }

  /** Tell it where an aim stands now. Returns the aim if this is the moment it was met. */
  set(id: AimId, count: number): Aim | null {
    this.counts.set(id, count);
    const aim = AIMS.find((a) => a.id === id);
    if (!aim || count < aim.goal || this.metAt.has(id)) return null;
    this.metAt.set(id, this.clock);
    return aim;
  }

  rows(dt: number): AimRow[] {
    this.clock += dt;
    return AIMS.map((aim) => {
      const at = this.metAt.get(aim.id);
      const count = this.count(aim.id);
      return { name: aim.name, short: aim.short, met: at !== undefined, count: count > aim.goal ? String(count) : `${count}/${aim.goal}`, glow: at === undefined ? 0 : Math.max(0, 1 - (this.clock - at) / 4) };
    });
  }
}
