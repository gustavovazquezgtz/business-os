import { Rng } from "@/lib/prng";
import type { FXPoint } from "@/domain/types";
import { APP_NOW } from "@/data/now";

// Keyframes loosely tracking the real USD/MXN trajectory — long-run peso depreciation
// punctuated by real volatility regimes (2008-09 GFC, the Jan-2017 post-election spike,
// the March-2020 COVID crash, the 2023-24 "super peso" appreciation, and the mid-2024
// post-election selloff) — settling in the 16-17 range as of "now". Not actual historical
// data, but shaped to feel like it for demo purposes.
const FX_KEYFRAMES: { date: string; rate: number }[] = [
  { date: "2006-09-01", rate: 10.8 },
  { date: "2008-08-01", rate: 10.1 },
  { date: "2009-03-01", rate: 14.8 }, // global financial crisis peak
  { date: "2009-12-01", rate: 13.1 },
  { date: "2011-06-01", rate: 11.7 },
  { date: "2012-12-01", rate: 13.0 },
  { date: "2014-06-01", rate: 12.9 },
  { date: "2014-12-01", rate: 14.7 },
  { date: "2015-06-01", rate: 15.3 },
  { date: "2015-12-01", rate: 17.2 },
  { date: "2016-06-01", rate: 18.9 },
  { date: "2016-11-01", rate: 18.5 },
  { date: "2017-01-01", rate: 21.9 }, // post-US-election peak
  { date: "2017-06-01", rate: 18.1 },
  { date: "2018-06-01", rate: 19.9 },
  { date: "2018-12-01", rate: 19.7 },
  { date: "2019-06-01", rate: 19.2 },
  { date: "2019-12-01", rate: 18.9 },
  { date: "2020-03-01", rate: 25.3 }, // COVID crash peak
  { date: "2020-06-01", rate: 22.3 },
  { date: "2020-12-01", rate: 19.9 },
  { date: "2021-06-01", rate: 19.9 },
  { date: "2021-12-01", rate: 20.5 },
  { date: "2022-06-01", rate: 19.9 },
  { date: "2022-12-01", rate: 19.5 },
  { date: "2023-06-01", rate: 17.2 },
  { date: "2023-12-01", rate: 16.9 },
  { date: "2024-04-01", rate: 16.3 }, // "super peso" strength peak
  { date: "2024-06-01", rate: 18.3 }, // post-election selloff
  { date: "2024-12-01", rate: 20.2 },
  { date: "2025-06-01", rate: 19.5 },
  { date: "2025-12-01", rate: 18.0 },
  { date: "2026-03-01", rate: 17.0 },
  { date: "2026-09-01", rate: 16.6 }, // now
];

function interpolatedRate(target: Date): number {
  const t = target.getTime();
  const frames = FX_KEYFRAMES.map((f) => ({ t: new Date(f.date).getTime(), rate: f.rate }));

  if (t <= frames[0].t) return frames[0].rate;
  if (t >= frames[frames.length - 1].t) return frames[frames.length - 1].rate;

  for (let i = 0; i < frames.length - 1; i++) {
    const a = frames[i];
    const b = frames[i + 1];
    if (t >= a.t && t <= b.t) {
      const progress = (t - a.t) / (b.t - a.t);
      return a.rate + (b.rate - a.rate) * progress;
    }
  }
  return frames[frames.length - 1].rate;
}

export function generateFXHistoryMonthly(): FXPoint[] {
  const rng = new Rng("fx-monthly-v2");
  const points: FXPoint[] = [];
  const startYear = APP_NOW.getFullYear() - 20;

  for (let y = startYear; y <= APP_NOW.getFullYear(); y++) {
    for (let m = 0; m < 12; m++) {
      const d = new Date(y, m, 1);
      if (d > APP_NOW) break;
      const base = interpolatedRate(d);
      // light month-to-month noise for texture; the keyframes already carry the big moves
      const rate = Math.max(9, base * (1 + rng.gaussian(0, 0.01)));
      points.push({ date: `${y}-${String(m + 1).padStart(2, "0")}-01`, rate: Number(rate.toFixed(4)) });
    }
  }
  return points;
}

export function generateFXHistoryDaily(anchorRate: number): FXPoint[] {
  const rng = new Rng("fx-daily-v2");
  const points: FXPoint[] = [];
  let rate = anchorRate;
  const days = 120;
  for (let i = days; i >= 0; i--) {
    const d = new Date(APP_NOW);
    d.setDate(d.getDate() - i);
    rate += rng.gaussian(0, rate * 0.003);
    rate = Math.max(14, rate);
    points.push({ date: d.toISOString().slice(0, 10), rate: Number(rate.toFixed(4)) });
  }
  // force the last point to land exactly on anchorRate for continuity with "live" values
  points[points.length - 1] = { date: points[points.length - 1].date, rate: Number(anchorRate.toFixed(4)) };
  return points;
}
