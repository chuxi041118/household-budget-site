// Hand-drawn inline SVG charts. No chart library, no network: every chart is
// built from the numbers passed in, so the pictures always match the ledger.
import { money } from './data.js';

// Donut of the four biggest spending categories plus "Other", with the total
// in the middle and a numbered key beside it.
export function donutSVG(rows, total) {
  const sorted = [...rows].sort((a, b) => b.spent - a.spent);
  const top = sorted.slice(0, 4);
  const other = sorted.slice(4).reduce((s, r) => s + r.spent, 0);
  const parts = [...top.map((r) => ({ name: r.name, value: r.spent, color: r.color }))];
  if (other > 0) parts.push({ name: 'Other', value: other, color: '#cbbfae' });

  const r = 78, cx = 100, cy = 100, circ = 2 * Math.PI * r;
  let offset = 0.25; // start at the top
  const arcs = parts.map((p) => {
    const frac = total ? p.value / total : 0;
    const dash = `${Math.max(frac * circ - 2, 0)} ${circ}`;
    const rot = offset * 360;
    offset += frac;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="34" stroke-dasharray="${dash}" stroke-dashoffset="0" transform="rotate(${rot - 90} ${cx} ${cy})"/>`;
  }).join('');
  const key = parts.map((p, i) => `<li><span class="key-dot" style="background:${p.color}"></span><b>${i + 1}.</b> ${p.name} — ${money(p.value)}</li>`).join('');
  return `<div class="chart-flex"><svg viewBox="0 0 200 200" role="img" aria-label="Spending by category, total ${money(total)}" class="donut">${arcs}<text x="100" y="96" text-anchor="middle" class="donut-total">${money(total)}</text><text x="100" y="116" text-anchor="middle" class="donut-sub">spent in Nov</text></svg><ol class="key">${key}</ol></div>`;
}

// Monthly spending bars, June to November, November highlighted.
export function barsSVG(months) {
  const max = Math.max(...months.map((m) => m.total));
  const w = 560, h = 220, base = 190, bw = 52, gap = (w - months.length * bw) / (months.length + 1);
  const bars = months.map((m, i) => {
    const bh = Math.round((m.total / max) * 140);
    const x = gap + i * (bw + gap);
    const y = base - bh;
    const last = i === months.length - 1;
    return `<g>
      <rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" fill="${last ? '#0e7a6d' : '#b9c4a8'}"/>
      <text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" class="bar-val">${money(m.total)}</text>
      <text x="${x + bw / 2}" y="${base + 20}" text-anchor="middle" class="bar-lab">${m.month}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Monthly spending, June to November" class="bars">${bars}<line x1="0" y1="${base}" x2="${w}" y2="${base}" stroke="#cbbfae" stroke-width="1"/></svg>`;
}

// A thin progress bar. pct over 100 turns it terracotta (over budget).
export function barHTML(pct, over) {
  const clamped = Math.max(0, Math.min(100, pct));
  return `<div class="pbar" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><span class="${over ? 'pbar-fill over' : 'pbar-fill'}" style="width:${clamped}%"></span></div>`;
}
