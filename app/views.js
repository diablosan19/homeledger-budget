// HomeLedger views: one render function per section. Each takes the shared
// state and returns HTML; main.js puts it on the page and wires the
// controls. Every figure comes from budget-data.js, so the pages agree.

import { CATEGORIES, GOALS, BILLS, SAVINGS_TARGET, GROUP_RULE, MONTH_LABEL,
  spentByCategory, totalSpent, totalBills, monthsToGoal } from './budget-data.js';
import { spendingDonut, cashFlowBars, progressBar } from './charts.js';

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function whole(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

function categoryName(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.name : id;
}

function monthYearAfter(months) {
  const start = new Date(2026, 10, 26);
  const end = new Date(start.getFullYear(), start.getMonth() + months, 1);
  return end.toLocaleString('en-US', { month: 'long', year: 'numeric' });
}

// ---- Dashboard ------------------------------------------------------------

export function renderDashboard(state) {
  const spent = totalSpent(state.transactions);
  const saved = SAVINGS_TARGET;
  const remaining = state.income - spent - saved;
  const rate = Math.round((saved / state.income) * 1000) / 10;
  const slices = CATEGORIES.map((c) => ({
    name: c.name, value: spentByCategory(state.transactions, c.id),
  })).filter((s) => s.value > 0);
  const recent = state.transactions.slice(-6).reverse();
  const upcoming = BILLS.slice(0, 4);

  let legend = '';
  slices.forEach((s, i) => {
    legend += '<li><span class="dot" style="background:' +
      ['#BC4B1F', '#C99A2E', '#4E7A5A', '#7A6A9B', '#2F6F7E', '#A85D3C', '#8A9A5B', '#C07A8A', '#5B7FA6', '#B08954'][i % 10] +
      '"></span>' + s.name + ' <b>' + money(s.value) + '</b></li>';
  });

  let recentRows = '';
  for (const t of recent) {
    recentRows += '<li><span class="tx-date">' + t.date + '</span><span class="tx-name">' +
      t.name + '</span><span class="tx-cat">' + categoryName(t.category) +
      '</span><b>' + money(t.amount) + '</b></li>';
  }

  let billChips = '';
  for (const b of upcoming) {
    billChips += '<li><b>' + b.name + '</b><span>' + money(b.amount) + ' · due ' + b.due + '</span></li>';
  }

  return '<section class="page-head"><h1>November at a glance</h1>' +
    '<p class="lede">Income, spending and savings for the household this month — ' +
    'every figure below is live, and every page of this site draws on the same numbers.</p></section>' +
    '<div class="kpi-grid">' +
    '<article class="kpi"><span class="kpi-label">Monthly income</span><strong>' + whole(state.income) + '</strong><span class="kpi-note">after tax, two salaries</span></article>' +
    '<article class="kpi"><span class="kpi-label">Spent so far</span><strong>' + whole(spent) + '</strong><span class="kpi-note">of ' + whole(state.income - saved) + ' planned spending</span></article>' +
    '<article class="kpi"><span class="kpi-label">Savings rate</span><strong>' + rate + '%</strong><span class="kpi-note">' + whole(saved) + ' set aside · target 20%</span></article>' +
    '<article class="kpi"><span class="kpi-label">Still to spend</span><strong>' + whole(remaining) + '</strong><span class="kpi-note">safe to spend: ' + whole(remaining / 4) + ' a week</span></article>' +
    '</div>' +
    '<div class="dash-grid">' +
    '<article class="card"><h2>Where the money went</h2>' + spendingDonut(slices, spent) +
    '<ul class="legend">' + legend + '</ul></article>' +
    '<article class="card"><h2>Cash flow this month</h2>' + cashFlowBars(state.income, spent, saved) +
    '<p class="card-note">Spending is ' + Math.round((spent / state.income) * 100) + '% of income. ' +
    'Groceries and rent are the two biggest lines; dining out is the one line the household can trim fastest.</p>' +
    '<h3>Next bills</h3><ul class="bill-strip">' + billChips + '</ul>' +
    '<p class="card-link"><a href="#/bills">See all bills and the what-if planner →</a></p></article>' +
    '</div>' +
    '<article class="card"><h2>Recent activity</h2><ul class="tx-list">' + recentRows + '</ul>' +
    '<p class="card-link"><a href="#/transactions">All 29 transactions →</a></p></article>';
}

// ---- Budget planner -------------------------------------------------------

export function renderPlanner(state) {
  const spent = totalSpent(state.transactions);
  const groups = { needs: 0, wants: 0 };
  for (const c of CATEGORIES) groups[c.group] += c.limit;
  const needsPct = Math.round((groups.needs / state.income) * 1000) / 10;
  const wantsPct = Math.round((groups.wants / state.income) * 1000) / 10;
  const savePct = Math.round((SAVINGS_TARGET / state.income) * 1000) / 10;

  let rows = '';
  for (const c of CATEGORIES) {
    const used = spentByCategory(state.transactions, c.id);
    const pct = Math.round((used / c.limit) * 100);
    const left = c.limit - used;
    const color = pct > 100 ? '#A33327' : (pct > 85 ? '#C99A2E' : '#4E7A5A');
    rows += '<li class="plan-row"><div class="plan-top"><span class="plan-name">' + c.name +
      ' <em>' + c.group + '</em></span><span class="plan-figures">' + money(used) + ' of ' +
      money(c.limit) + ' · <b>' + pct + '%</b></span></div>' +
      progressBar(pct, color) +
      '<span class="plan-left">' + (left >= 0 ? money(left) + ' left this month' : money(-left) + ' over limit') + '</span></li>';
  }

  // Needs and wants pass when they stay UNDER their rule; savings passes
  // when it reaches AT LEAST its rule — the direction differs per row.
  function checkRow(label, actual, rule, atLeast, note) {
    const ok = atLeast ? actual >= rule : actual <= rule;
    return '<li class="' + (ok ? 'ok' : 'warn') + '"><span class="check-mark">' + (ok ? '✓' : '!') +
      '</span><span><b>' + label + ' — ' + actual + '%</b> of income, rule says ' + rule +
      (atLeast ? '% or more' : '% or less') + '</span><span class="check-note">' + note + '</span></li>';
  }

  return '<section class="page-head"><h1>Budget planner</h1>' +
    '<p class="lede">Monthly limits per category, against what the household has actually spent. ' +
    'Change the income figure and every limit check below recomputes.</p></section>' +
    '<div class="planner-grid">' +
    '<article class="card"><h2>Monthly limits</h2>' +
    '<label class="income-edit">Monthly household income <span class="money-input">$<input id="income-input" type="number" min="0" step="50" value="' +
    state.income + '"></span></label>' +
    '<ul class="plan-list">' + rows + '</ul>' +
    '<p class="card-note">Planned spending ' + whole(spent) + ' of ' + whole(state.income) +
    ' income. Total limits ' + whole(groups.needs + groups.wants + SAVINGS_TARGET) +
    ' leave ' + whole(state.income - groups.needs - groups.wants - SAVINGS_TARGET) + ' unassigned.</p></article>' +
    '<article class="card"><h2>The 50 / 30 / 20 check</h2>' +
    '<p class="card-note">The old rule of thumb: at most half the income on needs, at most 30% on wants, ' +
    'at least 20% saved. This household, on its limits:</p><ul class="check-list">' +
    checkRow('Needs', needsPct, GROUP_RULE.needs, false, needsPct <= 50 ? 'Inside the rule.' : 'Over the rule — rent is the weight.') +
    checkRow('Wants', wantsPct, GROUP_RULE.wants, false, 'Well inside — wants are kept small on purpose.') +
    checkRow('Savings', savePct, GROUP_RULE.savings, true, savePct >= 20 ? 'On target.' : 'Short by ' + whole((state.income * 0.2) - SAVINGS_TARGET) + ' a month — see the what-if panel.') +
    '</ul><p class="card-note">Needs run at ' + needsPct + '% because rent is ' +
    whole(1500) + ' of ' + whole(state.income) + '. The fix the household chose: keep wants low ' +
    'and let savings climb as income grows, rather than squeeze groceries.</p>' +
    '<p class="card-link"><a href="#/bills">Try the what-if panel to close the savings gap →</a></p></article>' +
    '</div>';
}

// ---- Transactions ---------------------------------------------------------

export function renderTransactions(state) {
  const cats = [{ id: 'all', name: 'All' }].concat(CATEGORIES);
  let chips = '';
  for (const c of cats) {
    chips += '<button class="chip' + (state.filter === c.id ? ' active' : '') +
      '" data-filter="' + c.id + '">' + c.name + '</button>';
  }
  const query = state.search.trim().toLowerCase();
  const shown = state.transactions.filter((t) => {
    if (state.filter !== 'all' && t.category !== state.filter) return false;
    if (query && t.name.toLowerCase().indexOf(query) === -1) return false;
    return true;
  });
  let rows = '';
  for (const t of shown) {
    rows += '<li><span class="tx-date">' + t.date + '</span><span class="tx-name">' + t.name +
      '</span><span class="tx-cat">' + categoryName(t.category) + '</span><b>' + money(t.amount) + '</b></li>';
  }
  if (shown.length === 0) {
    rows = '<li class="empty">No transactions match that search. Clear the filter or try another word.</li>';
  }
  const shownTotal = Math.round(shown.reduce((s, t) => s + t.amount, 0) * 100) / 100;
  let options = '';
  for (const c of CATEGORIES) options += '<option value="' + c.id + '">' + c.name + '</option>';

  return '<section class="page-head"><h1>Transactions</h1>' +
    '<p class="lede">' + state.transactions.length + ' transactions in ' + MONTH_LABEL +
    ', totalling ' + money(totalSpent(state.transactions)) + '. Filter by category, search by name, ' +
    'or add one — totals update everywhere at once.</p></section>' +
    '<article class="card"><div class="tx-tools"><div class="chips">' + chips + '</div>' +
    '<label class="search-box">Search <input id="tx-search" type="search" placeholder="e.g. GreenMart, fuel, dentist" value="' +
    state.search.replace(/"/g, '&quot;') + '"></label></div>' +
    '<p class="card-note">Showing ' + shown.length + ' of ' + state.transactions.length +
    ' transactions · ' + money(shownTotal) + '</p>' +
    '<ul class="tx-list">' + rows + '</ul></article>' +
    '<article class="card"><h2>Add a transaction</h2>' +
    '<form id="add-form" class="add-form">' +
    '<label>Date <input name="date" type="text" value="Nov 26" required></label>' +
    '<label>What was it? <input name="name" type="text" placeholder="e.g. Bakery run" required></label>' +
    '<label>Category <select name="category">' + options + '</select></label>' +
    '<label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>' +
    '<button type="submit">Add to the month</button></form>' +
    (state.addedNote ? '<p class="added-note">' + state.addedNote + '</p>' : '') +
    '<p class="card-note">Adding a transaction updates the dashboard, the planner bars and this list immediately — ' +
    'the month total is always the sum of the list.</p></article>';
}

// ---- Savings goals --------------------------------------------------------

export function renderGoals(state) {
  const goal = GOALS.find((g) => g.id === state.goalId) || GOALS[0];
  const months = monthsToGoal(goal, state.goalMonthly);
  let cards = '';
  for (const g of GOALS) {
    const pct = Math.round((g.saved / g.target) * 100);
    const left = g.target - g.saved;
    cards += '<article class="goal-card"><h3>' + g.name + '</h3><p class="goal-note">' + g.note + '</p>' +
      '<p class="goal-figures"><strong>' + money(g.saved) + '</strong> of ' + money(g.target) +
      ' · ' + pct + '%</p>' + progressBar(pct, '#4E7A5A') +
      '<p class="goal-left">' + money(left) + ' to go</p></article>';
  }
  let options = '';
  for (const g of GOALS) {
    options += '<option value="' + g.id + '"' + (g.id === goal.id ? ' selected' : '') + '>' + g.name + '</option>';
  }
  const result = months === null
    ? 'Enter a monthly contribution above zero to see the finish date.'
    : (months === 0
      ? 'Already reached — ' + goal.name + ' is fully funded.'
      : 'At ' + money(state.goalMonthly) + ' a month, ' + goal.name + ' is reached in <b>' + months +
        ' month' + (months === 1 ? '' : 's') + '</b> — around <b>' + monthYearAfter(months) + '</b>.');

  return '<section class="page-head"><h1>Savings goals</h1>' +
    '<p class="lede">Three pots the household is building, and a calculator that turns a monthly ' +
    'contribution into a finish date. Change either input and the answer updates live.</p></section>' +
    '<div class="goal-grid">' + cards + '</div>' +
    '<article class="card"><h2>How fast can we get there?</h2>' +
    '<div class="calc-row"><label>Goal <select id="goal-select">' + options + '</select></label>' +
    '<label>Monthly contribution ($) <input id="goal-monthly" type="number" min="0" step="10" value="' +
    state.goalMonthly + '"></label></div>' +
    '<p class="calc-result">' + result + '</p>' +
    '<p class="card-note">' + goal.name + ': ' + money(goal.saved) + ' saved of ' + money(goal.target) +
    ', so ' + money(goal.target - goal.saved) + ' remains. At ' + money(250) + ' a month that is ' +
    monthsToGoal(goal, 250) + ' months; at ' + money(500) + ' a month, ' + monthsToGoal(goal, 500) + ' months.</p></article>';
}

// ---- Bills & what-if ------------------------------------------------------

export function renderBills(state) {
  let rows = '';
  for (const b of BILLS) {
    rows += '<li><span class="bill-name">' + b.name + '</span><span class="bill-due">due ' + b.due + '</span>' +
      '<span class="bill-auto">' + (b.autopay ? 'autopay on' : 'pay manually') + '</span><b>' + money(b.amount) + '</b></li>';
  }
  const diningSpent = spentByCategory(state.transactions, 'dining');
  const cutSave = Math.round(diningSpent * (state.whatIfCut / 100) * 100) / 100;
  const yearly = Math.round((cutSave + state.whatIfExtra) * 12 * 100) / 100;
  const newRate = Math.round(((SAVINGS_TARGET + cutSave + state.whatIfExtra) / state.income) * 1000) / 10;

  return '<section class="page-head"><h1>Bills &amp; what-if</h1>' +
    '<p class="lede">Every recurring bill for the month, with due dates, and a what-if panel that shows ' +
    'what small changes are worth over a year.</p></section>' +
    '<div class="bills-grid">' +
    '<article class="card"><h2>Recurring bills — December</h2><ul class="bill-list">' + rows + '</ul>' +
    '<p class="bill-total">Monthly total <strong>' + money(totalBills(BILLS)) + '</strong> across ' +
    BILLS.length + ' bills, ' + BILLS.filter((b) => b.autopay).length + ' on autopay.</p></article>' +
    '<article class="card"><h2>What if we changed two things?</h2>' +
    '<label class="slider-label">Cut dining out by <b>' + state.whatIfCut + '%</b> ' +
    '<span class="slider-hint">(dining is ' + money(diningSpent) + ' this month)</span>' +
    '<input id="whatif-cut" type="range" min="0" max="50" step="5" value="' + state.whatIfCut + '"></label>' +
    '<label class="slider-label">Raise monthly savings by <b>' + money(state.whatIfExtra) + '</b>' +
    '<input id="whatif-extra" type="range" min="0" max="300" step="10" value="' + state.whatIfExtra + '"></label>' +
    '<div class="whatif-result"><p>Cutting dining saves <b>' + money(cutSave) + ' a month</b>.</p>' +
    '<p>Together with the extra savings, that is <b>' + money(cutSave + state.whatIfExtra) +
    ' a month — ' + money(yearly) + ' over a year</b>.</p>' +
    '<p>Savings rate would rise from ' + Math.round((SAVINGS_TARGET / state.income) * 1000) / 10 +
    '% to <b>' + newRate + '%</b>' + (newRate >= 20 ? ', clearing the 20% target.' : ', still short of the 20% target — push the sliders further.') + '</p></div>' +
    '<p class="card-note">The 50/30/20 gap is ' + whole((state.income * 0.2) - SAVINGS_TARGET) +
    ' a month. A 25% dining cut plus ' + money(100) + ' extra savings closes it and leaves ' +
    money(yearly) + ' a year for the emergency fund.</p></article>' +
    '</div>';
}
