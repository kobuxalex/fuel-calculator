/**
 * Zero-dependency SVG chart renderers for offline mobile usage.
 */

const MONTH_NAMES = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  el: ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μαΐ', 'Ιουν', 'Ιουλ', 'Αυγ', 'Σεπ', 'Οκτ', 'Νοε', 'Δεκ']
};

function formatMonthLabel(ym, lang = 'en') {
  const [, m] = ym.split('-');
  const idx = Number(m) - 1;
  const list = MONTH_NAMES[lang] || MONTH_NAMES.en;
  return list[idx] || ym;
}

function formatShortDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

export function renderLineChart(container, points, options = {}) {
  if (!container) return;
  const {
    unit = '',
    decimals = 2,
    strokeColor = '#007AFF',
    emptyText = 'Need at least 2 entries for chart.'
  } = options;

  if (!points || points.length < 2) {
    container.innerHTML = `<div class="chart-empty">${emptyText}</div>`;
    return;
  }

  const width = 340;
  const height = 164;
  const padL = 38;
  const padR = 14;
  const padT = 18;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const vals = points.map((p) => p.value);
  let minV = Math.min(...vals);
  let maxV = Math.max(...vals);
  if (minV === maxV) {
    minV = Math.max(0, minV - 1);
    maxV = maxV + 1;
  } else {
    const margin = (maxV - minV) * 0.14;
    minV = Math.max(0, minV - margin);
    maxV = maxV + margin;
  }

  const coords = points.map((p, i) => {
    const x = padL + (i / (points.length - 1)) * plotW;
    const y = padT + (1 - (p.value - minV) / (maxV - minV)) * plotH;
    return { x, y, ...p };
  });

  const pathD = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const areaD = `${pathD} L ${coords[coords.length - 1].x.toFixed(1)} ${(
    padT + plotH
  ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const midV = (minV + maxV) / 2;
  const yTicks = [maxV, midV, minV];
  const gradId = `grad-${Math.random().toString(36).slice(2, 7)}`;

  const gridLines = yTicks
    .map((v) => {
      const y = padT + (1 - (v - minV) / (maxV - minV)) * plotH;
      return `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" class="chart-grid" />
        <text x="${padL - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" class="chart-axis">${v.toFixed(decimals)}</text>
      `;
    })
    .join('');

  const xIndexes = [0, Math.floor((coords.length - 1) / 2), coords.length - 1];
  const uniqueX = [...new Set(xIndexes)];
  const xLabels = uniqueX
    .map((idx) => {
      const c = coords[idx];
      return `<text x="${c.x.toFixed(1)}" y="${height - 6}" text-anchor="middle" class="chart-axis">${formatShortDate(c.date)}</text>`;
    })
    .join('');

  const dots = coords
    .map((c, i) => {
      const isLast = i === coords.length - 1;
      return `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${isLast ? 4.2 : 2.8}" fill="${strokeColor}" class="chart-dot"><title>${formatShortDate(c.date)}: ${c.value.toFixed(decimals)} ${unit}</title></circle>`;
    })
    .join('');

  const last = coords[coords.length - 1];
  const lastLabel = `${last.value.toFixed(decimals)} ${unit}`;

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Chart">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.28" />
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.0" />
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${areaD}" fill="url(#${gradId})" />
      <path d="${pathD}" fill="none" stroke="${strokeColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      ${dots}
      ${xLabels}
      <text x="${Math.min(last.x, width - 48).toFixed(1)}" y="${Math.max(12, last.y - 8).toFixed(1)}" text-anchor="middle" class="chart-latest">${lastLabel}</text>
    </svg>
  `;
}

export function renderBarChart(container, months, { lang = 'en', emptyText = 'No monthly data yet.' } = {}) {
  if (!container) return;
  if (!months || months.length === 0) {
    container.innerHTML = `<div class="chart-empty">${emptyText}</div>`;
    return;
  }

  const width = 340;
  const height = 168;
  const padL = 12;
  const padR = 12;
  const padT = 22;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxVal = Math.max(...months.map((m) => m.totalEur), 10);
  const slotW = plotW / months.length;
  const barW = Math.min(34, slotW * 0.56);

  const bars = months
    .map((m, idx) => {
      const h = (m.totalEur / maxVal) * plotH;
      const x = padL + idx * slotW + (slotW - barW) / 2;
      const y = padT + (plotH - h);
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(2, h).toFixed(1)}" rx="6" class="chart-bar" />
          <text x="${(x + barW / 2).toFixed(1)}" y="${Math.max(12, y - 5).toFixed(1)}" text-anchor="middle" class="chart-bar-val">${Math.round(m.totalEur)}€</text>
          <text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" class="chart-axis">${formatMonthLabel(m.key, lang)}</text>
        </g>
      `;
    })
    .join('');

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Monthly spend">
      ${bars}
    </svg>
  `;
}
