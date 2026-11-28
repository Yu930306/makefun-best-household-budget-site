// Hearth Budget — routing, state and controls.
//
// The site is one page with hash routes (#/, #/transactions, #/budgets,
// #/goals, #/reports). State starts from the sample data in data.js and
// every change the visitor makes is kept in localStorage, so the budget
// they edit is still there when they come back.

import { CATEGORIES, GOALS, INCOME_CATEGORIES, MONTHS, TRANSACTIONS } from './data.js';
import { VIEWS } from './views.js';

const STORE_KEY = 'hearth-budget-v1';

function freshState() {
  return {
    month: '2026-11',
    txns: TRANSACTIONS.map((t) => ({ ...t })),
    budgets: Object.fromEntries(Object.entries(CATEGORIES).map(([id, [, , budget]]) => [id, budget])),
    goals: GOALS.map((g) => ({ ...g })),
    filters: { q: '', cat: 'all', type: 'all' },
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return freshState();
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved.txns) || !saved.budgets || !Array.isArray(saved.goals)) return freshState();
    return { ...freshState(), ...saved, filters: { q: '', cat: 'all', type: 'all' } };
  } catch {
    return freshState();
  }
}

function saveState() {
  const { filters, ...rest } = state;
  localStorage.setItem(STORE_KEY, JSON.stringify(rest));
}

let state = loadState();
const app = document.getElementById('app');

function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const view = VIEWS[hash] || VIEWS['/'];
  app.innerHTML = view(state);
  wireControls();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + (hash === '/' ? '/' : hash));
  });
  window.scrollTo(0, 0);
}

function expenseOptions() {
  return Object.entries(CATEGORIES)
    .filter(([id]) => id !== 'savings')
    .map(([id, [label]]) => `<option value="${id}">${label}</option>`)
    .join('');
}

function incomeOptions() {
  return Object.entries(INCOME_CATEGORIES)
    .map(([id, label]) => `<option value="${id}">${label}</option>`)
    .join('');
}

function wireControls() {
  const monthSelect = document.getElementById('month-select');
  if (monthSelect) {
    monthSelect.addEventListener('change', () => {
      state.month = monthSelect.value;
      saveState();
      route();
    });
  }

  const reset = document.getElementById('reset-data');
  if (reset) {
    reset.addEventListener('click', () => {
      localStorage.removeItem(STORE_KEY);
      state = freshState();
      route();
    });
  }

  const addForm = document.getElementById('add-form');
  if (addForm) {
    const typeSelect = document.getElementById('add-type');
    const catSelect = document.getElementById('add-cat');
    typeSelect.addEventListener('change', () => {
      catSelect.innerHTML = typeSelect.value === 'income' ? incomeOptions() : expenseOptions();
    });
    addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(addForm);
      const amount = Number(data.get('amount'));
      const date = String(data.get('date') || `${state.month}-15`);
      if (!Number.isFinite(amount) || amount <= 0) return;
      const type = String(data.get('type'));
      state.txns.push({
        id: 'u' + Date.now().toString(36),
        date,
        desc: String(data.get('desc') || 'Untitled').slice(0, 60),
        cat: String(data.get('cat')),
        type: type === 'income' ? 'income' : 'expense',
        amount: Math.round(amount * 100) / 100,
      });
      if (!date.startsWith(state.month)) state.month = date.slice(0, 7);
      if (!MONTHS.some((m) => m.id === state.month)) state.month = '2026-11';
      saveState();
      route();
    });
  }

  app.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.txns = state.txns.filter((t) => t.id !== btn.getAttribute('data-del'));
      saveState();
      route();
    });
  });

  const q = document.getElementById('filter-q');
  if (q) q.addEventListener('input', () => { state.filters.q = q.value; route(); });
  const fc = document.getElementById('filter-cat');
  if (fc) fc.addEventListener('change', () => { state.filters.cat = fc.value; route(); });
  const ft = document.getElementById('filter-type');
  if (ft) ft.addEventListener('change', () => { state.filters.type = ft.value; route(); });
  const clear = document.getElementById('clear-filters');
  if (clear) {
    clear.addEventListener('click', () => {
      state.filters = { q: '', cat: 'all', type: 'all' };
      route();
    });
  }

  app.querySelectorAll('[data-budget-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = Number(new FormData(form).get('budget'));
      if (Number.isFinite(value) && value >= 0) {
        state.budgets[form.getAttribute('data-budget-form')] = Math.round(value);
        saveState();
        route();
      }
    });
  });

  app.querySelectorAll('[data-goal-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = Number(new FormData(form).get('amount'));
      const goal = state.goals.find((g) => g.id === form.getAttribute('data-goal-form'));
      if (goal && Number.isFinite(value) && value > 0) {
        goal.saved = Math.round((goal.saved + value) * 100) / 100;
        saveState();
        route();
      }
    });
  });

  const newGoal = document.getElementById('new-goal-form');
  if (newGoal) {
    newGoal.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(newGoal);
      const target = Number(data.get('target'));
      const name = String(data.get('name') || '').trim();
      if (!name || !Number.isFinite(target) || target <= 0) return;
      state.goals.push({
        id: 'g' + Date.now().toString(36),
        name: name.slice(0, 40),
        target: Math.round(target),
        saved: 0,
        note: String(data.get('note') || '').slice(0, 60) || 'A new goal',
      });
      saveState();
      route();
    });
  }

  // Keep the filter's search box focused where the visitor left it.
  if (q) {
    q.focus();
    q.setSelectionRange(q.value.length, q.value.length);
  }
}

window.addEventListener('hashchange', route);
route();
