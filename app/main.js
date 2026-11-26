// Hearth router + wiring. Hash routes, one page each; all edits go through
// data.js and re-render, so the numbers on screen always match the ledger.
//
//   #/                Overview
//   #/transactions    Ledger + add / edit / delete (filter via form state)
//   #/budgets         Category envelopes
//   #/goals           Savings goals + deposits
//   #/reports         Charts and ranked categories
//   #/settings        Household name, export, reset
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.
import { loadState, saveState, resetState, nextId, money, CATEGORIES } from './data.js';
import { overview, transactionsPage, budgetsPage, goalsPage, reportsPage, settingsPage, missing } from './views.js';

const app = document.getElementById('app');
let state = loadState();
let filter = { cat: 'all', kind: 'all', q: '' };

function route() {
  const hash = location.hash || '#/';
  const [path, query] = hash.slice(2).split('?');
  const params = new URLSearchParams(query || '');
  return { path: path || '', edit: params.get('edit') };
}

function render() {
  window.__shotReady = false;
  const { path, edit } = route();
  const pages = {
    '': () => overview(state),
    transactions: () => transactionsPage(state, filter, edit),
    budgets: () => budgetsPage(state),
    goals: () => goalsPage(state),
    reports: () => reportsPage(state),
    settings: () => settingsPage(state),
  };
  const titles = {
    '': 'Hearth — Household Budget · November 2026',
    transactions: 'Transactions | Hearth',
    budgets: 'Budgets | Hearth',
    goals: 'Savings Goals | Hearth',
    reports: 'Reports | Hearth',
    settings: 'Settings | Hearth',
  };
  const page = pages[path];
  document.title = titles[path] ?? 'Not found | Hearth';
  app.innerHTML = page ? page() : missing();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === (path === '' ? 'overview' : path));
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function persist() {
  saveState(state);
  render();
}

function formData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

app.addEventListener('submit', (ev) => {
  const form = ev.target;
  ev.preventDefault();
  if (form.id === 'txn-form') {
    const d = formData(form);
    const amount = Math.round(Number(d.amount));
    if (!d.merchant.trim() || !amount || amount <= 0 || !d.date) return;
    const editingId = form.dataset.editing;
    const entry = {
      id: editingId || nextId('t', state.transactions),
      date: d.date,
      merchant: d.merchant.trim().slice(0, 60),
      category: d.kind === 'income' ? 'income' : d.category,
      kind: d.kind,
      amount,
      note: (d.note || '').trim().slice(0, 80),
    };
    if (editingId) {
      const i = state.transactions.findIndex((t) => t.id === editingId);
      if (i >= 0) state.transactions[i] = entry;
    } else {
      state.transactions.push(entry);
    }
    persist();
  } else if (form.id === 'budget-form') {
    const d = formData(form);
    for (const c of CATEGORIES) {
      const v = Math.round(Number(d['budget-' + c.id]));
      if (Number.isFinite(v) && v >= 0) state.budgets[c.id] = v;
    }
    persist();
  } else if (form.id === 'goal-form') {
    const d = formData(form);
    const target = Math.round(Number(d.target));
    const saved = Math.max(0, Math.round(Number(d.saved) || 0));
    if (!d.name.trim() || !target || target <= 0) return;
    state.goals.push({
      id: nextId('g', state.goals),
      name: d.name.trim().slice(0, 40),
      detail: (d.detail || '').trim().slice(0, 80) || 'A new family goal',
      target,
      saved: Math.min(saved, target),
    });
    persist();
  } else if (form.classList.contains('deposit')) {
    const d = formData(form);
    const amount = Math.round(Number(d.amount));
    if (!amount || amount <= 0) return;
    const goal = state.goals.find((g) => g.id === form.dataset.goal);
    if (goal) goal.saved = Math.min(goal.saved + amount, goal.target);
    persist();
  } else if (form.id === 'settings-form') {
    const d = formData(form);
    if (d.household.trim()) state.household = d.household.trim().slice(0, 40);
    persist();
  }
});

app.addEventListener('click', (ev) => {
  const del = ev.target.closest('[data-delete]');
  if (del) {
    const txn = state.transactions.find((t) => t.id === del.dataset.delete);
    if (txn && window.confirm(`Delete “${txn.merchant}” (${money(txn.amount)})?`)) {
      state.transactions = state.transactions.filter((t) => t.id !== del.dataset.delete);
      persist();
    }
    return;
  }
  if (ev.target.id === 'reset-btn') {
    if (window.confirm('Reset everything to the original November seed data? Your edits will be lost.')) {
      state = resetState();
      filter = { cat: 'all', kind: 'all', q: '' };
      persist();
      const note = document.getElementById('settings-note');
      if (note) note.textContent = 'Reset done — the original November ledger is back.';
    }
    return;
  }
  if (ev.target.id === 'export-btn') {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'hearth-ledger-november-2026.json';
    a.click();
    URL.revokeObjectURL(url);
    const note = document.getElementById('settings-note');
    if (note) note.textContent = 'Ledger downloaded as hearth-ledger-november-2026.json.';
  }
});

// Filters re-render the list as they change, without leaving the page.
app.addEventListener('input', (ev) => {
  const form = ev.target.closest('#txn-filter');
  if (!form) return;
  const d = formData(form);
  filter = { cat: d.cat || 'all', kind: d.kind || 'all', q: d.q || '' };
  const { path } = route();
  if (path === 'transactions') render();
});

window.addEventListener('hashchange', render);
render();
