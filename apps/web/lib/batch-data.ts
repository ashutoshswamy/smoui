// Deterministic demo data for the docs, so server and client agree.
const lcg = (seed: number) => () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

/** About half a year of daily activity, quieter on weekends, ending 2026-03-31. */
export const contributions = (() => {
  const r = lcg(7), out: { date: string; value: number }[] = [];
  const end = Date.UTC(2026, 2, 31);
  for (let i = 0; i < 26 * 7; i++) {
    const t = end - i * 86400000, wd = new Date(t).getUTCDay();
    const wave = 0.5 + 0.5 * Math.sin(i / 17);
    const v = Math.round(r() * (wd === 0 || wd === 6 ? 3 : 9) * (0.4 + wave));
    out.push({ date: new Date(t).toISOString().slice(0, 10), value: r() < 0.18 ? 0 : v });
  }
  return out;
})();

/** 260 response times in ms, bell-shaped with a long tail. */
export const latencies = (() => {
  const r = lcg(21);
  return Array.from({ length: 260 }, () => Math.round(120 + (r() + r() + r() + r() - 2) * 90 + (r() < 0.07 ? r() * 220 : 0)));
})();
