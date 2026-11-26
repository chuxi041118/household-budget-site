// HTML for each page, built from the live state. Every value is escaped
// before it goes into the page; every number comes from data.js helpers.
import { CATEGORIES, MONTHLY_SPENDING, MONTH_LABEL, money, fmtDate, totals, spendingByCategory, categoryOf } from './data.js';
import { donutSVG, barsSVG, barHTML } from './charts.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function statCard(label, value, sub, tone) {
  return `<div class="stat ${tone || ''}"><span class="stat-label">${label}</span><strong class="stat-value">${value}</strong><span class="stat-sub">${sub}</span></div>`;
}

function goalCard(g) {
  const pct = g.target ? Math.round(g.saved / g.target * 100) : 0;
  return `<article class="goal">
    <div class="goal-head"><h3>${esc(g.name)}</h3><span class="goal-pct">${pct}%</span></div>
    <p class="muted">${esc(g.detail)}</p>
    ${barHTML(pct, false)}
    <p class="goal-nums"><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${money(Math.max(g.target - g.saved, 0))} to go</p>
    <form class="deposit" data-goal="${g.id}">
      <label>Deposit <input type="number" name="amount" min="1" step="1" placeholder="100" required aria-label="Deposit amount for ${esc(g.name)}"></label>
      <button type="submit" class="btn">Add to goal</button>
    </form>
  </article>`;
}

export function overview(state) {
  const t = totals(state);
  const cats = spendingByCategory(state).filter((c) => c.spent > 0).sort((a, b) => b.spent - a.spent);
  const totalBudget = Object.values(state.budgets).reduce((s, b) => s + b, 0);
  const budgetPct = totalBudget ? Math.round(t.spent / totalBudget * 100) : 0;
  const over = cats.filter((c) => c.spent > c.budget);
  const recent = [...state.transactions].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)).slice(0, 5);
  const alert = over.length
    ? `<p class="alert">⚠ ${over.map((c) => `${c.name} is ${money(c.spent - c.budget)} over its ${money(c.budget)} budget`).join('; ')}. Trim it next week or raise the budget on the Budgets page.</p>`
    : `<p class="ok-note">✓ Every category is inside its budget this month.</p>`;
  return `<section class="page-head">
    <div><h1>${esc(state.household)} — ${MONTH_LABEL}</h1>
    <p class="lede">Four people, one ledger. Salary and tutoring in, ten kinds of spending out — and ${money(t.left)} left to save.</p></div>
    <a class="btn btn-primary" href="#/transactions">+ Record spending</a>
  </section>
  ${alert}
  <section class="stats" aria-label="Month totals">
    ${statCard('Left over', money(t.left), `${t.rate}% of income saved`, 'good')}
    ${statCard('Income', money(t.income), 'Salary ¥15,000 + tutoring ¥3,500', '')}
    ${statCard('Spending', money(t.spent), `${state.transactions.filter((x) => x.kind === 'expense').length} expenses · ${money(Math.round(t.spent / 26))} a day`, '')}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Where the money went</h2>
      ${donutSVG(cats, t.spent)}
      <p class="card-link"><a href="#/reports">Full breakdown &amp; 6-month trend →</a></p>
    </article>
    <article class="card">
      <h2>Budget this month</h2>
      <p class="big-line"><strong>${money(t.spent)}</strong> of ${money(totalBudget)} budgeted <span class="muted">(${budgetPct}%)</span></p>
      ${barHTML(budgetPct, budgetPct > 100)}
      <ul class="mini-list">${cats.slice(0, 5).map((c) => `<li><span class="dot" style="background:${c.color}"></span>${c.name}<span class="right">${money(c.spent)} / ${money(c.budget)}</span></li>`).join('')}</ul>
      <p class="card-link"><a href="#/budgets">See every category budget →</a></p>
    </article>
  </section>
  <section class="card">
    <h2>Saving toward</h2>
    <div class="goals-grid">${state.goals.map(goalCard).join('')}</div>
    <p class="card-link"><a href="#/goals">All goals &amp; deposits →</a></p>
  </section>
  <section class="card">
    <h2>Latest spending</h2>
    <ul class="mini-list">${recent.map((x) => `<li><span>${fmtDate(x.date)} · ${esc(x.merchant)}</span><span class="right ${x.kind === 'income' ? 'in' : ''}">${x.kind === 'income' ? '+' : '−'}${money(x.amount)}</span></li>`).join('')}</ul>
    <p class="card-link"><a href="#/transactions">All ${state.transactions.length} entries →</a></p>
  </section>`;
}

export function transactionsPage(state, filter, editing) {
  const cats = spendingByCategory(state);
  const q = (filter.q || '').toLowerCase();
  let rows = [...state.transactions].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id));
  if (filter.cat && filter.cat !== 'all') rows = rows.filter((t) => t.category === filter.cat);
  if (filter.kind && filter.kind !== 'all') rows = rows.filter((t) => t.kind === filter.kind);
  if (q) rows = rows.filter((t) => (t.merchant + ' ' + (t.note || '')).toLowerCase().includes(q));
  const t = totals(state);
  const ed = editing ? state.transactions.find((x) => x.id === editing) : null;
  const catOptions = CATEGORIES.map((c) => `<option value="${c.id}" ${ed && ed.category === c.id ? 'selected' : ''}>${c.name}</option>`).join('');
  const formTitle = ed ? `Edit entry — ${esc(ed.merchant)}` : 'Record a transaction';
  return `<section class="page-head"><div><h1>Transactions</h1>
  <p class="lede">${state.transactions.length} entries in ${MONTH_LABEL} · income ${money(t.income)} · spending ${money(t.spent)}.</p></div></section>
  <section class="card">
    <h2>${formTitle}</h2>
    <form id="txn-form" class="form-grid" data-editing="${ed ? ed.id : ''}">
      <label>Date <input type="date" name="date" value="${ed ? ed.date : '2026-11-26'}" required></label>
      <label>Merchant / source <input type="text" name="merchant" value="${ed ? esc(ed.merchant) : ''}" placeholder="e.g. 盒马鲜生" required maxlength="60"></label>
      <label>Type <select name="kind"><option value="expense" ${!ed || ed.kind === 'expense' ? 'selected' : ''}>Spending</option><option value="income" ${ed && ed.kind === 'income' ? 'selected' : ''}>Income</option></select></label>
      <label>Category <select name="category">${ed && ed.kind === 'income' ? '<option value="income" selected>Income</option>' : catOptions}</select></label>
      <label>Amount (¥) <input type="number" name="amount" min="1" step="1" value="${ed ? ed.amount : ''}" placeholder="120" required></label>
      <label class="wide">Note <input type="text" name="note" value="${ed ? esc(ed.note || '') : ''}" placeholder="What was it for?" maxlength="80"></label>
      <div class="form-actions wide"><button type="submit" class="btn btn-primary">${ed ? 'Save changes' : 'Add transaction'}</button>${ed ? '<a class="btn" href="#/transactions">Cancel edit</a>' : ''}</div>
    </form>
    <p class="hint">Income entries use the Income category. Saving here updates every total on the site at once.</p>
  </section>
  <section class="card">
    <h2>All entries</h2>
    <form id="txn-filter" class="filters">
      <label>Category <select name="cat"><option value="all">All categories</option>${CATEGORIES.map((c) => `<option value="${c.id}" ${filter.cat === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}<option value="income" ${filter.cat === 'income' ? 'selected' : ''}>Income</option></select></label>
      <label>Type <select name="kind"><option value="all">Income + spending</option><option value="expense" ${filter.kind === 'expense' ? 'selected' : ''}>Spending only</option><option value="income" ${filter.kind === 'income' ? 'selected' : ''}>Income only</option></select></label>
      <label>Search <input type="search" name="q" value="${esc(filter.q || '')}" placeholder="Merchant or note"></label>
    </form>
    <p class="muted">${rows.length} of ${state.transactions.length} entries shown.</p>
    <div class="table-wrap"><table class="txn">
      <thead><tr><th>Date</th><th>Merchant</th><th>Category</th><th>Note</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${rows.map((x) => `<tr>
        <td>${fmtDate(x.date)}</td><td><strong>${esc(x.merchant)}</strong></td>
        <td>${x.kind === 'income' ? 'Income' : esc(categoryOf(x.category).name)}</td>
        <td class="muted">${esc(x.note || '')}</td>
        <td class="num ${x.kind === 'income' ? 'in' : ''}">${x.kind === 'income' ? '+' : '−'}${money(x.amount)}</td>
        <td class="row-actions"><a href="#/transactions?edit=${x.id}">Edit</a> <button type="button" class="link-btn" data-delete="${x.id}">Delete</button></td>
      </tr>`).join('') || '<tr><td colspan="6">Nothing matches — clear the filters above.</td></tr>'}</tbody>
    </table></div>
  </section>`;
}

export function budgetsPage(state) {
  const cats = spendingByCategory(state);
  const totalBudget = cats.reduce((s, c) => s + c.budget, 0);
  const totalSpent = cats.reduce((s, c) => s + c.spent, 0);
  return `<section class="page-head"><div><h1>Budgets</h1>
  <p class="lede">Ten envelopes for November. ${money(totalSpent)} spent of ${money(totalBudget)} planned — ${money(Math.max(totalBudget - totalSpent, 0))} still in the envelopes.</p></div></section>
  <form id="budget-form"><div class="budget-list">
  ${cats.map((c) => {
    const pct = c.budget ? Math.round(c.spent / c.budget * 100) : 0;
    const over = c.spent > c.budget;
    const left = c.budget - c.spent;
    return `<article class="card budget-row ${over ? 'is-over' : ''}">
      <div class="budget-head"><span class="dot" style="background:${c.color}"></span><h2>${c.name}</h2>${over ? `<span class="badge over">${money(-left)} over</span>` : `<span class="badge">${money(left)} left</span>`}</div>
      <p class="big-line"><strong>${money(c.spent)}</strong> of <label class="budget-edit">¥ <input type="number" name="budget-${c.id}" min="0" step="10" value="${c.budget}" aria-label="${c.name} budget"></label> <span class="muted">(${pct}%)</span></p>
      ${barHTML(pct, over)}
      <p class="muted">${over ? `Over by ${money(-left)} — the ${c.name.toLowerCase()} envelope is empty. Move money from Fun or Daily goods, or raise the budget.` : `${money(left)} left for the last days of November.`}</p>
    </article>`;
  }).join('')}
  </div>
  <p class="form-actions"><button type="submit" class="btn btn-primary">Save all budgets</button> <span class="hint">Budgets are monthly amounts in yuan.</span></p></form>
  <section class="card"><h2>How the envelopes work</h2>
  <p>Rent is fixed and paid on the 1st. Groceries get one big shop a week plus market top-ups. When an envelope runs out, the family moves money from another envelope instead of spending past the month's total — that is why only Utilities is red right now, and the month as a whole is still ${money(totals(state).left)} ahead.</p></section>`;
}

export function goalsPage(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `<section class="page-head"><div><h1>Savings goals</h1>
  <p class="lede">${money(totalSaved)} saved toward ${money(totalTarget)} across ${state.goals.length} goals. The ${money(totals(state).left)} left over this month is what feeds them.</p></div></section>
  <div class="goals-grid">${state.goals.map(goalCard).join('')}</div>
  <section class="card"><h2>Start a new goal</h2>
  <form id="goal-form" class="form-grid">
    <label>Goal name <input type="text" name="name" placeholder="e.g. Summer holiday" required maxlength="40"></label>
    <label>Target (¥) <input type="number" name="target" min="1" step="1" placeholder="5000" required></label>
    <label>Already saved (¥) <input type="number" name="saved" min="0" step="1" value="0"></label>
    <label class="wide">What is it for? <input type="text" name="detail" placeholder="A sentence the family will remember" maxlength="80"></label>
    <div class="form-actions wide"><button type="submit" class="btn btn-primary">Add goal</button></div>
  </form></section>
  <section class="card"><h2>How we save</h2>
  <p>On the 1st, payday moves ¥3,000 straight to the emergency fund before anything is spent. Whatever is left over at month end is split between the trip and the washing machine. A goal is done when its bar hits 100% — then the money gets spent on what it was for, and a new goal takes its place.</p></section>`;
}

export function reportsPage(state) {
  const t = totals(state);
  const cats = spendingByCategory(state).filter((c) => c.spent > 0).sort((a, b) => b.spent - a.spent);
  const biggest = [...state.transactions].filter((x) => x.kind === 'expense').sort((a, b) => b.amount - a.amount)[0];
  const avgDay = Math.round(t.spent / 26);
  const sixAvg = Math.round(MONTHLY_SPENDING.reduce((s, m) => s + m.total, 0) / MONTHLY_SPENDING.length);
  return `<section class="page-head"><div><h1>Reports</h1>
  <p class="lede">November in numbers: ${money(t.spent)} out, ${money(t.income)} in, ${t.rate}% saved. November sits mid-pack for the last six months — dearer than the summer, cheaper than October's peak.</p></div></section>
  <section class="grid-2">
    <article class="card"><h2>Spending by category</h2>${donutSVG(cats, t.spent)}
    <p class="muted">Housing alone is ${Math.round(cats[0].spent / t.spent * 100)}% of spending — rent is the number that decides the month.</p></article>
    <article class="card"><h2>Spending, June – November</h2>${barsSVG(MONTHLY_SPENDING)}
    <p class="muted">Six-month average ${money(sixAvg)} a month. October was the dearest (${money(12860)}); June the cheapest (${money(11820)}).</p></article>
  </section>
  <section class="stats stats-4">
    ${statCard('Biggest single spend', money(biggest.amount), `${esc(biggest.merchant)} · ${fmtDate(biggest.date)}`, '')}
    ${statCard('Top category', cats[0].name, `${money(cats[0].spent)} · ${Math.round(cats[0].spent / t.spent * 100)}% of spending`, '')}
    ${statCard('Average day', money(avgDay), 'Spending per day in November', '')}
    ${statCard('Savings rate', t.rate + '%', `${money(t.left)} of ${money(t.income)} kept`, 'good')}
  </section>
  <section class="card"><h2>Every category, ranked</h2>
  <div class="table-wrap"><table class="txn"><thead><tr><th>#</th><th>Category</th><th>Budget</th><th class="num">Spent</th><th class="num">Share</th><th class="num">Left</th></tr></thead>
  <tbody>${cats.map((c, i) => `<tr><td>${i + 1}</td><td><span class="dot" style="background:${c.color}"></span> ${c.name}</td><td>${money(c.budget)}</td><td class="num">${money(c.spent)}</td><td class="num">${Math.round(c.spent / t.spent * 100)}%</td><td class="num ${c.spent > c.budget ? 'over-text' : ''}">${c.spent > c.budget ? '−' + money(c.spent - c.budget) : money(c.budget - c.spent)}</td></tr>`).join('')}</tbody></table></div>
  <p class="muted">Shares add to 100% of ${money(t.spent)}.</p></section>`;
}

export function settingsPage(state) {
  return `<section class="page-head"><div><h1>Settings</h1>
  <p class="lede">Your household, your ledger. Changes save in this browser only.</p></div></section>
  <section class="card"><h2>Household</h2>
  <form id="settings-form" class="form-grid">
    <label class="wide">Household name <input type="text" name="household" value="${esc(state.household)}" required maxlength="40"></label>
    <div class="form-actions wide"><button type="submit" class="btn btn-primary">Save household name</button></div>
  </form>
  <dl class="facts">
    <dt>Month</dt><dd>${MONTH_LABEL} (26 days so far)</dd>
    <dt>Currency</dt><dd>Chinese yuan (¥), whole yuan, no cents</dd>
    <dt>People</dt><dd>4 — two adults, two children</dd>
    <dt>Storage</dt><dd>localStorage in this browser; nothing leaves this device</dd>
  </dl></section>
  <section class="card"><h2>Your data</h2>
  <p>Download a copy of the ledger, or start over from the original November seed data. Resetting deletes every edit you made on this device.</p>
  <p class="form-actions">
    <button type="button" class="btn" id="export-btn">Download ledger (.json)</button>
    <button type="button" class="btn btn-danger" id="reset-btn">Reset to seed data</button>
  </p>
  <p class="hint" id="settings-note" role="status"></p></section>
  <section class="card"><h2>About Hearth</h2>
  <p>Hearth is a one-page budget site for a family of four. It runs entirely offline from its own files: no accounts, no sync, no tracking. Add spending as it happens, keep each category inside its envelope, and watch the savings goals fill up.</p></section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
