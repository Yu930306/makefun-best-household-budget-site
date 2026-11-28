// Hearth Budget — one render function per page. Each takes the current
// state and returns an HTML string; main.js puts it in <main> and wires
// the controls. Nothing here fetches anything: every number comes from
// the transactions in state.

import { CATEGORIES, HOUSEHOLD, INCOME_CATEGORIES, MONTHS, TREND } from './data.js';

export function money(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function monthLabel(monthId) {
  return (MONTHS.find((m) => m.id === monthId) || MONTHS[0]).label;
}

export function monthTxns(state) {
  return state.txns.filter((t) => t.date.startsWith(state.month)).sort((a, b) => (a.date < b.date ? 1 : -1));
}

// Income, spending (everything spent except savings moves), savings moves.
export function monthSums(state) {
  let income = 0;
  let spending = 0;
  let savings = 0;
  for (const t of monthTxns(state)) {
    if (t.type === 'income') income += t.amount;
    else if (t.cat === 'savings') savings += t.amount;
    else spending += t.amount;
  }
  return { income, spending, savings, left: income - spending - savings };
}

export function categorySpent(state, cat) {
  return monthTxns(state).filter((t) => t.type === 'expense' && t.cat === cat).reduce((s, t) => s + t.amount, 0);
}

function bar(pct, colour, over) {
  const w = Math.min(100, Math.max(0, pct));
  return `<div class="bar"><div class="bar-fill${over ? ' over' : ''}" style="width:${w}%;background:${colour}"></div></div>`;
}

function monthPicker(state) {
  return `<label class="month-pick">Month
    <select id="month-select">${MONTHS.map((m) => `<option value="${m.id}"${m.id === state.month ? ' selected' : ''}>${m.label}</option>`).join('')}</select>
  </label>`;
}

function addForm(state, compact) {
  const cats = Object.entries(CATEGORIES)
    .filter(([id]) => id !== 'savings')
    .map(([id, [label]]) => `<option value="${id}">${label}</option>`)
    .join('');
  return `<form id="add-form" class="card add-form">
    <h2>${compact ? 'Quick add' : 'Add a transaction'}</h2>
    <div class="form-grid">
      <label>Date <input type="date" name="date" value="${state.month}-15" min="2026-10-01" max="2026-11-30" required></label>
      <label>Description <input type="text" name="desc" placeholder="e.g. Whole Foods Market" maxlength="60" required></label>
      <label>Type
        <select name="type" id="add-type">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </label>
      <label>Category
        <select name="cat" id="add-cat">${cats}</select>
      </label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button type="submit" class="btn">Add</button>
    </div>
  </form>`;
}

function txnRows(txns) {
  if (!txns.length) return '<p class="empty">No transactions match. Try clearing a filter.</p>';
  return `<ul class="txn-list">${txns
    .map((t) => {
      const label = t.type === 'income' ? (INCOME_CATEGORIES[t.cat] || t.cat) : (CATEGORIES[t.cat] || [])[0] || t.cat;
      const colour = t.type === 'income' ? '#1f4d3a' : (CATEGORIES[t.cat] || [])[1] || '#888';
      const sign = t.type === 'income' ? '+' : '−';
      return `<li>
        <span class="txn-date">${t.date.slice(5)}</span>
        <span class="txn-desc">${esc(t.desc)}</span>
        <span class="txn-cat" style="--dot:${colour}">${esc(label)}</span>
        <span class="txn-amount ${t.type}">${sign}${money(t.amount)}</span>
        <button class="del" data-del="${t.id}" title="Delete">×</button>
      </li>`;
    })
    .join('')}</ul>`;
}

export function viewDashboard(state) {
  const s = monthSums(state);
  const txns = monthTxns(state);
  const top = Object.keys(CATEGORIES)
    .filter((c) => c !== 'savings')
    .map((c) => ({ cat: c, spent: categorySpent(state, c), budget: state.budgets[c] }))
    .filter((r) => r.spent > 0)
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 6);
  const savedPct = s.income ? Math.round(((s.savings + Math.max(0, s.left)) / s.income) * 100) : 0;
  return `
  <section class="hero">
    <div>
      <h1>${esc(HOUSEHOLD.name)} — ${monthLabel(state.month)}</h1>
      <p>${esc(HOUSEHOLD.members)} · ${esc(HOUSEHOLD.note)}</p>
    </div>
    ${monthPicker(state)}
  </section>
  <section class="stats">
    <div class="stat"><span>Income</span><strong class="income">${money(s.income)}</strong></div>
    <div class="stat"><span>Spending</span><strong>${money(s.spending)}</strong></div>
    <div class="stat"><span>Saved this month</span><strong>${money(s.savings)}</strong><small>${s.income ? Math.round((s.savings / s.income) * 100) : 0}% of income</small></div>
    <div class="stat"><span>Left over</span><strong class="${s.left < 0 ? 'over-text' : 'income'}">${money(s.left)}</strong><small>${savedPct}% of income kept or saved</small></div>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Where the money went</h2>
      ${top
        .map((r) => {
          const [label, colour] = CATEGORIES[r.cat];
          const pct = r.budget ? Math.round((r.spent / r.budget) * 100) : 0;
          const over = r.spent > r.budget;
          return `<div class="budget-row">
            <div class="budget-head"><span>${label}</span><span>${money(r.spent)} of ${money(r.budget)} · ${pct}%${over ? ' — over budget' : ''}</span></div>
            ${bar(pct, colour, over)}
          </div>`;
        })
        .join('')}
      <p class="more-link"><a href="#/budgets">See all budgets →</a></p>
    </section>
    <section class="card">
      <h2>Recent transactions</h2>
      ${txnRows(txns.slice(0, 6))}
      <p class="more-link"><a href="#/transactions">All transactions →</a></p>
    </section>
  </div>
  ${addForm(state, true)}
  <p class="reset-line"><button class="link-btn" id="reset-data">Reset to sample data</button></p>`;
}

export function viewTransactions(state) {
  const f = state.filters;
  let txns = monthTxns(state);
  if (f.cat !== 'all') txns = txns.filter((t) => t.cat === f.cat);
  if (f.type !== 'all') txns = txns.filter((t) => t.type === f.type);
  if (f.q) txns = txns.filter((t) => t.desc.toLowerCase().includes(f.q.toLowerCase()));
  const spent = txns.filter((t) => t.type === 'expense' && t.cat !== 'savings').reduce((s, t) => s + t.amount, 0);
  const allCats = [...Object.entries(CATEGORIES), ...Object.entries(INCOME_CATEGORIES).map(([id, label]) => [id, [label]])];
  return `
  <section class="page-head">
    <div><h1>Transactions</h1><p>${monthLabel(state.month)} · every dollar in and out.</p></div>
    ${monthPicker(state)}
  </section>
  <section class="card filters">
    <label>Search <input type="search" id="filter-q" placeholder="Search descriptions…" value="${esc(f.q)}"></label>
    <label>Category
      <select id="filter-cat">
        <option value="all">All categories</option>
        ${allCats.map(([id, [label]]) => `<option value="${id}"${f.cat === id ? ' selected' : ''}>${label}</option>`).join('')}
      </select>
    </label>
    <label>Type
      <select id="filter-type">
        <option value="all"${f.type === 'all' ? ' selected' : ''}>Income &amp; expenses</option>
        <option value="income"${f.type === 'income' ? ' selected' : ''}>Income only</option>
        <option value="expense"${f.type === 'expense' ? ' selected' : ''}>Expenses only</option>
      </select>
    </label>
    <button class="btn ghost" id="clear-filters">Clear</button>
  </section>
  <p class="summary-line">Showing ${txns.length} of ${monthTxns(state).length} transactions · ${money(spent)} spent in this view.</p>
  <section class="card">${txnRows(txns)}</section>
  ${addForm(state, false)}`;
}

export function viewBudgets(state) {
  const rows = Object.keys(CATEGORIES)
    .filter((c) => c !== 'savings')
    .map((c) => ({ cat: c, spent: categorySpent(state, c), budget: state.budgets[c] }));
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);
  const over = rows.filter((r) => r.spent > r.budget);
  return `
  <section class="page-head">
    <div><h1>Budgets</h1><p>${monthLabel(state.month)} · monthly limits per category. Edit a limit and save it — the bars update at once.</p></div>
    ${monthPicker(state)}
  </section>
  <section class="stats">
    <div class="stat"><span>Total budget</span><strong>${money(totalBudget)}</strong></div>
    <div class="stat"><span>Total spent</span><strong>${money(totalSpent)}</strong><small>${totalBudget ? Math.round((totalSpent / totalBudget) * 100) : 0}% of budget used</small></div>
    <div class="stat"><span>Over budget</span><strong class="${over.length ? 'over-text' : 'income'}">${over.length} categor${over.length === 1 ? 'y' : 'ies'}</strong><small>${over.length ? over.map((r) => CATEGORIES[r.cat][0]).join(', ') : 'Nothing over budget'}</small></div>
  </section>
  <section class="card budget-table">
    ${rows
      .map((r) => {
        const [label, colour] = CATEGORIES[r.cat];
        const pct = r.budget ? Math.round((r.spent / r.budget) * 100) : 0;
        const isOver = r.spent > r.budget;
        return `<div class="budget-row tall">
          <div class="budget-head"><span>${label}</span><span>${money(r.spent)} of ${money(r.budget)} · ${pct}%${isOver ? ' — over by ' + money(r.spent - r.budget) : ''}</span></div>
          ${bar(pct, colour, isOver)}
          <form class="budget-edit" data-budget-form="${r.cat}">
            <label>Monthly limit ($) <input type="number" name="budget" min="0" step="1" value="${r.budget}"></label>
            <button type="submit" class="btn small">Save</button>
          </form>
        </div>`;
      })
      .join('')}
  </section>`;
}

export function viewGoals(state) {
  return `
  <section class="page-head">
    <div><h1>Savings goals</h1><p>What the household is saving for, and how close each goal is.</p></div>
  </section>
  <section class="goal-grid">
    ${state.goals
      .map((g) => {
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        return `<div class="card goal">
          <h2>${esc(g.name)}</h2>
          <p class="goal-note">${esc(g.note)}</p>
          <p class="goal-amounts"><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${pct}%</p>
          ${bar(pct, '#1f4d3a', false)}
          <form class="goal-add" data-goal-form="${g.id}">
            <label>Add to this goal ($) <input type="number" name="amount" min="1" step="1" placeholder="100"></label>
            <button type="submit" class="btn small">Add</button>
          </form>
        </div>`;
      })
      .join('')}
  </section>
  <form id="new-goal-form" class="card add-form">
    <h2>Start a new goal</h2>
    <div class="form-grid">
      <label>Goal name <input type="text" name="name" placeholder="e.g. Holiday fund" maxlength="40" required></label>
      <label>Target amount ($) <input type="number" name="target" min="1" step="1" placeholder="1000" required></label>
      <label>Note <input type="text" name="note" placeholder="What is it for?" maxlength="60"></label>
      <button type="submit" class="btn">Create goal</button>
    </div>
  </form>`;
}

export function viewReports(state) {
  const s = monthSums(state);
  const prev = state.month === '2026-11' ? '2026-10' : '2026-11';
  const prevTxns = state.txns.filter((t) => t.date.startsWith(prev));
  const prevSpending = prevTxns.filter((t) => t.type === 'expense' && t.cat !== 'savings').reduce((a, t) => a + t.amount, 0);
  const diff = s.spending - prevSpending;
  const topCat = Object.keys(CATEGORIES)
    .filter((c) => c !== 'savings')
    .map((c) => ({ cat: c, spent: categorySpent(state, c) }))
    .sort((a, b) => b.spent - a.spent)[0];
  const maxSpend = Math.max(...TREND.map((t) => Math.max(t.income, t.spending)));
  const catRows = Object.keys(CATEGORIES)
    .filter((c) => c !== 'savings')
    .map((c) => ({ cat: c, spent: categorySpent(state, c) }))
    .filter((r) => r.spent > 0)
    .sort((a, b) => b.spent - a.spent);
  return `
  <section class="page-head">
    <div><h1>Reports</h1><p>${monthLabel(state.month)} · six months of income and spending, and where the money goes.</p></div>
    ${monthPicker(state)}
  </section>
  <section class="card">
    <h2>Income vs spending — last 6 months</h2>
    <div class="chart">
      ${TREND.map((t) => {
        const cur = t.month === state.month;
        return `<div class="chart-col${cur ? ' current' : ''}">
          <div class="chart-bars">
            <div class="chart-bar income-bar" style="height:${Math.round((t.income / maxSpend) * 100)}%" title="Income ${money(t.income)}"></div>
            <div class="chart-bar spend-bar" style="height:${Math.round((t.spending / maxSpend) * 100)}%" title="Spending ${money(t.spending)}"></div>
          </div>
          <span>${t.label}</span>
        </div>`;
      }).join('')}
    </div>
    <p class="legend"><span class="swatch income-sw"></span> Income <span class="swatch spend-sw"></span> Spending · ${monthLabel(state.month)} in bold</p>
  </section>
  <div class="two-col">
    <section class="card">
      <h2>Spending by category — ${monthLabel(state.month)}</h2>
      ${catRows
        .map((r) => {
          const [label, colour] = CATEGORIES[r.cat];
          const pct = s.spending ? Math.round((r.spent / s.spending) * 100) : 0;
          return `<div class="budget-row">
            <div class="budget-head"><span>${label}</span><span>${money(r.spent)} · ${pct}%</span></div>
            ${bar(pct, colour, false)}
          </div>`;
        })
        .join('')}
    </section>
    <section class="card">
      <h2>What stands out</h2>
      <ul class="insights">
        <li><strong>${CATEGORIES[topCat.cat][0]}</strong> is the biggest spend at ${money(topCat.spent)} — ${s.spending ? Math.round((topCat.spent / s.spending) * 100) : 0}% of all spending.</li>
        <li>Spending is ${diff >= 0 ? 'up' : 'down'} ${money(Math.abs(diff))} vs ${prev === '2026-10' ? 'October' : 'November'} (${money(prevSpending)}).</li>
        <li>Income covers spending ${s.spending ? (s.income / s.spending).toFixed(1) : '—'}× over; ${money(s.left)} is left after spending and savings.</li>
        <li>The household saved ${money(s.savings)} this month — ${s.income ? Math.round((s.savings / s.income) * 100) : 0}% of income — before counting the leftover.</li>
      </ul>
    </section>
  </div>`;
}

export const VIEWS = {
  '/': viewDashboard,
  '/transactions': viewTransactions,
  '/budgets': viewBudgets,
  '/goals': viewGoals,
  '/reports': viewReports,
};
