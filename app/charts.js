// HomeLedger charts: small SVG charts drawn from the budget figures.
// No chart library, no images — every bar and slice is computed from the
// same category totals the rest of the site shows.

const PALETTE = ['#BC4B1F', '#C99A2E', '#4E7A5A', '#7A6A9B', '#2F6F7E',
  '#A85D3C', '#8A9A5B', '#C07A8A', '#5B7FA6', '#B08954'];

// A donut of spending by category. Returns an SVG string; the centre label
// names the total so the chart reads even when shrunk.
export function spendingDonut(slices, total) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 78;
  const width = 34;
  const circumference = 2 * Math.PI * r;
  let offset = 0;
  let parts = '';
  slices.forEach((slice, i) => {
    const share = total > 0 ? slice.value / total : 0;
    const len = share * circumference;
    parts += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' +
      PALETTE[i % PALETTE.length] + '" stroke-width="' + width + '" stroke-dasharray="' +
      len.toFixed(1) + ' ' + (circumference - len).toFixed(1) + '" stroke-dashoffset="' +
      (-offset).toFixed(1) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')" />';
    offset += len;
  });
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="Spending by category donut chart">' +
    parts +
    '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" class="donut-total">$' +
    total.toLocaleString('en-US') + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" class="donut-label">spent in Nov</text>' +
    '</svg>';
}

// Horizontal cash-flow bars: income, spending and savings side by side,
// each bar scaled to the largest of the three.
export function cashFlowBars(income, spent, savings) {
  const max = Math.max(income, spent, savings, 1);
  const rows = [
    { label: 'Income', value: income, color: '#4E7A5A' },
    { label: 'Spending', value: spent, color: '#BC4B1F' },
    { label: 'Savings set aside', value: savings, color: '#C99A2E' },
  ];
  let out = '<div class="flow-bars">';
  for (const row of rows) {
    const pct = Math.round((row.value / max) * 100);
    out += '<div class="flow-row"><span class="flow-label">' + row.label +
      '</span><span class="flow-track"><span class="flow-fill" style="width:' + pct +
      '%;background:' + row.color + '"></span></span><span class="flow-value">$' +
      row.value.toLocaleString('en-US') + '</span></div>';
  }
  return out + '</div>';
}

// A thin progress bar used by the planner, goals and bills pages.
export function progressBar(percent, color) {
  const clamped = Math.max(0, Math.min(100, percent));
  return '<span class="bar-track"><span class="bar-fill" style="width:' +
    clamped.toFixed(1) + '%;background:' + (color || '#4E7A5A') + '"></span></span>';
}
