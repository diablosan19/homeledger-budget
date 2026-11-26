// HomeLedger main: hash routing, shared state and control wiring.
// State lives in this page only — nothing is stored, nothing is sent
// anywhere. Every view re-renders from the same state, so a change in one
// place (a new transaction, a new income figure) shows up everywhere.

import { DEFAULT_INCOME, TRANSACTIONS } from './budget-data.js';
import { renderDashboard, renderPlanner, renderTransactions, renderGoals, renderBills } from './views.js';

const state = {
  income: DEFAULT_INCOME,
  transactions: TRANSACTIONS.slice(),
  filter: 'all',
  search: '',
  goalId: 'emergency',
  goalMonthly: 250,
  whatIfCut: 25,
  whatIfExtra: 100,
  addedNote: '',
};

const ROUTES = {
  '': renderDashboard,
  'planner': renderPlanner,
  'transactions': renderTransactions,
  'goals': renderGoals,
  'bills': renderBills,
};

const TITLES = {
  '': 'Dashboard',
  'planner': 'Budget planner',
  'transactions': 'Transactions',
  'goals': 'Savings goals',
  'bills': 'Bills & what-if',
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return ROUTES[hash] ? hash : '';
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route];
  const main = document.getElementById('page');
  main.innerHTML = view(state);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
  document.title = 'HomeLedger — ' + TITLES[route];
  wireControls(route);
  window.__shotReady = true;
}

function wireControls(route) {
  if (route === 'planner') {
    const incomeInput = document.getElementById('income-input');
    incomeInput.addEventListener('input', () => {
      const value = Number(incomeInput.value);
      if (value > 0) {
        state.income = value;
        render();
        document.getElementById('income-input').focus();
      }
    });
  }
  if (route === 'transactions') {
    document.querySelectorAll('[data-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.filter = chip.dataset.filter;
        render();
      });
    });
    const search = document.getElementById('tx-search');
    search.addEventListener('input', () => {
      state.search = search.value;
      const keepFocus = search.selectionStart;
      render();
      const again = document.getElementById('tx-search');
      again.focus();
      again.setSelectionRange(keepFocus, keepFocus);
    });
    document.getElementById('add-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.target;
      const amount = Math.round(Number(form.amount.value) * 100) / 100;
      if (!amount || amount <= 0) return;
      state.transactions.push({
        date: form.date.value.trim() || 'Nov 26',
        name: form.name.value.trim(),
        category: form.category.value,
        amount: amount,
      });
      state.addedNote = 'Added: ' + form.name.value.trim() + ' — $' +
        amount.toFixed(2) + '. The month total is now $' +
        state.transactions.reduce((s, t) => s + t.amount, 0).toFixed(2) + '.';
      form.reset();
      form.date.value = 'Nov 26';
      render();
    });
  }
  if (route === 'goals') {
    document.getElementById('goal-select').addEventListener('change', (event) => {
      state.goalId = event.target.value;
      render();
    });
    document.getElementById('goal-monthly').addEventListener('input', (event) => {
      const value = Number(event.target.value);
      if (value >= 0) {
        state.goalMonthly = value;
        render();
        document.getElementById('goal-monthly').focus();
      }
    });
  }
  if (route === 'bills') {
    document.getElementById('whatif-cut').addEventListener('input', (event) => {
      state.whatIfCut = Number(event.target.value);
      render();
    });
    document.getElementById('whatif-extra').addEventListener('input', (event) => {
      state.whatIfExtra = Number(event.target.value);
      render();
    });
  }
}

window.addEventListener('hashchange', render);
render();
