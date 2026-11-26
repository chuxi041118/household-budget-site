// Hearth seed data + storage. Every figure below is the Chen family's own
// November 2026 ledger. Totals are always derived from the transaction list,
// so category sums, total spending and the balance can never drift apart.
export const STORE_KEY = 'hearth-budget-v1';

export const CATEGORIES = [
  { id: 'housing',    name: 'Housing',    color: '#14532d', budget: 4200 },
  { id: 'groceries',  name: 'Groceries',  color: '#0e7a6d', budget: 3000 },
  { id: 'utilities',  name: 'Utilities',  color: '#4d7ea8', budget: 650 },
  { id: 'transport',  name: 'Transport',  color: '#7a6aa8', budget: 900 },
  { id: 'kids',       name: 'Kids',       color: '#d9a441', budget: 1800 },
  { id: 'health',     name: 'Health',     color: '#8a9a5b', budget: 600 },
  { id: 'dining',     name: 'Dining out', color: '#c25e3a', budget: 800 },
  { id: 'fun',        name: 'Fun',        color: '#b85c8a', budget: 700 },
  { id: 'clothing',   name: 'Clothing',   color: '#5b7f95', budget: 500 },
  { id: 'misc',       name: 'Daily goods', color: '#9a8a7a', budget: 600 },
];

export const MONTH_LABEL = 'November 2026';

// Past six months of total spending, for the trend chart on Reports.
// Average is ¥12,334; October (¥12,860) was the dearest, June (¥11,820) the cheapest.
export const MONTHLY_SPENDING = [
  { month: 'Jun', total: 11820 },
  { month: 'Jul', total: 12540 },
  { month: 'Aug', total: 11980 },
  { month: 'Sep', total: 12310 },
  { month: 'Oct', total: 12860 },
  { month: 'Nov', total: 12491 },
];

export const SEED_TRANSACTIONS = [
  // Income — salary lands on the 1st, tutoring money on the 7th.
  { id: 't01', date: '2026-11-01', merchant: 'Salary — Northwind Studio', category: 'income', kind: 'income', amount: 15000, note: 'October pay' },
  { id: 't02', date: '2026-11-07', merchant: 'Weekend tutoring', category: 'income', kind: 'income', amount: 3500, note: 'Four Saturday sessions' },

  // Housing
  { id: 't03', date: '2026-11-01', merchant: 'Rent — Landlord Li', category: 'housing', kind: 'expense', amount: 4200, note: 'Two-bedroom flat, Tianhe' },

  // Groceries — 9 trips, ¥2,850 in all.
  { id: 't04', date: '2026-11-02', merchant: '盒马鲜生', category: 'groceries', kind: 'expense', amount: 486, note: 'Weekly shop' },
  { id: 't05', date: '2026-11-05', merchant: '永辉超市', category: 'groceries', kind: 'expense', amount: 312, note: 'Fruit and rice' },
  { id: 't06', date: '2026-11-08', merchant: '盒马鲜生', category: 'groceries', kind: 'expense', amount: 428, note: 'Weekly shop' },
  { id: 't07', date: '2026-11-12', merchant: '菜市场', category: 'groceries', kind: 'expense', amount: 156, note: 'Vegetables and eggs' },
  { id: 't08', date: '2026-11-15', merchant: '永辉超市', category: 'groceries', kind: 'expense', amount: 389, note: 'Weekly shop' },
  { id: 't09', date: '2026-11-19', merchant: '盒马鲜生', category: 'groceries', kind: 'expense', amount: 402, note: 'Weekly shop' },
  { id: 't10', date: '2026-11-22', merchant: '菜市场', category: 'groceries', kind: 'expense', amount: 178, note: 'Vegetables and fish' },
  { id: 't11', date: '2026-11-25', merchant: '永辉超市', category: 'groceries', kind: 'expense', amount: 346, note: 'Snacks and milk' },
  { id: 't12', date: '2026-11-26', merchant: '盒马鲜生', category: 'groceries', kind: 'expense', amount: 153, note: 'Top-up shop' },

  // Utilities — 5 bills, ¥698. Over the ¥650 budget: the heater ran all month.
  { id: 't13', date: '2026-11-03', merchant: '中国移动', category: 'utilities', kind: 'expense', amount: 128, note: 'Two phone plans' },
  { id: 't14', date: '2026-11-06', merchant: '国家电网', category: 'utilities', kind: 'expense', amount: 214, note: 'Electricity, October use' },
  { id: 't15', date: '2026-11-10', merchant: '自来水公司', category: 'utilities', kind: 'expense', amount: 86, note: 'Water bill' },
  { id: 't16', date: '2026-11-18', merchant: '燃气公司', category: 'utilities', kind: 'expense', amount: 142, note: 'Gas bill' },
  { id: 't17', date: '2026-11-24', merchant: '中国移动', category: 'utilities', kind: 'expense', amount: 128, note: 'Broadband top-up' },

  // Transport — 7 trips, ¥884.
  { id: 't18', date: '2026-11-02', merchant: '地铁充值', category: 'transport', kind: 'expense', amount: 100, note: 'Metro card top-up' },
  { id: 't19', date: '2026-11-04', merchant: '滴滴出行', category: 'transport', kind: 'expense', amount: 46, note: 'Rainy-day ride' },
  { id: 't20', date: '2026-11-09', merchant: '加油站', category: 'transport', kind: 'expense', amount: 280, note: 'Full tank' },
  { id: 't21', date: '2026-11-13', merchant: '地铁充值', category: 'transport', kind: 'expense', amount: 100, note: 'Metro card top-up' },
  { id: 't22', date: '2026-11-17', merchant: '滴滴出行', category: 'transport', kind: 'expense', amount: 58, note: 'Airport run for grandma' },
  { id: 't23', date: '2026-11-21', merchant: '停车费', category: 'transport', kind: 'expense', amount: 60, note: 'Mall parking' },
  { id: 't24', date: '2026-11-26', merchant: '加油站', category: 'transport', kind: 'expense', amount: 240, note: 'Full tank' },

  // Kids — 5 items, ¥1,744.
  { id: 't25', date: '2026-11-03', merchant: '兴趣班', category: 'kids', kind: 'expense', amount: 600, note: 'Piano, November term' },
  { id: 't26', date: '2026-11-07', merchant: '文具店', category: 'kids', kind: 'expense', amount: 128, note: 'School supplies' },
  { id: 't27', date: '2026-11-11', merchant: '幼儿园餐费', category: 'kids', kind: 'expense', amount: 320, note: 'Kindergarten meals' },
  { id: 't28', date: '2026-11-16', merchant: '绘本馆', category: 'kids', kind: 'expense', amount: 96, note: 'Picture books' },
  { id: 't29', date: '2026-11-20', merchant: '兴趣班', category: 'kids', kind: 'expense', amount: 600, note: 'Swimming, November term' },

  // Health — 3 items, ¥360.
  { id: 't30', date: '2026-11-08', merchant: '药店', category: 'health', kind: 'expense', amount: 86, note: 'Cold medicine' },
  { id: 't31', date: '2026-11-14', merchant: '社区医院', category: 'health', kind: 'expense', amount: 210, note: 'Dental check-up' },
  { id: 't32', date: '2026-11-23', merchant: '药店', category: 'health', kind: 'expense', amount: 64, note: 'Vitamins' },

  // Dining out — 5 meals, ¥608.
  { id: 't33', date: '2026-11-05', merchant: '沙县小吃', category: 'dining', kind: 'expense', amount: 38, note: 'Quick lunch' },
  { id: 't34', date: '2026-11-10', merchant: '海底捞', category: 'dining', kind: 'expense', amount: 286, note: 'Birthday hotpot' },
  { id: 't35', date: '2026-11-15', merchant: '麦当劳', category: 'dining', kind: 'expense', amount: 74, note: 'Kids asked for it' },
  { id: 't36', date: '2026-11-22', merchant: '楼下粤菜馆', category: 'dining', kind: 'expense', amount: 168, note: 'Sunday family dinner' },
  { id: 't37', date: '2026-11-25', merchant: '沙县小吃', category: 'dining', kind: 'expense', amount: 42, note: 'Quick lunch' },

  // Fun — 4 outings, ¥394.
  { id: 't38', date: '2026-11-06', merchant: '电影院', category: 'fun', kind: 'expense', amount: 96, note: 'Friday film night' },
  { id: 't39', date: '2026-11-12', merchant: '优酷会员', category: 'fun', kind: 'expense', amount: 30, note: 'Monthly streaming' },
  { id: 't40', date: '2026-11-17', merchant: '游乐场', category: 'fun', kind: 'expense', amount: 180, note: 'Playground day' },
  { id: 't41', date: '2026-11-24', merchant: '电影院', category: 'fun', kind: 'expense', amount: 88, note: 'Saturday film' },

  // Clothing — 2 buys, ¥455.
  { id: 't42', date: '2026-11-09', merchant: '优衣库', category: 'clothing', kind: 'expense', amount: 299, note: 'Winter coat for dad' },
  { id: 't43', date: '2026-11-19', merchant: '淘宝童装', category: 'clothing', kind: 'expense', amount: 156, note: 'Kids winter clothes' },

  // Daily goods — 3 buys, ¥298.
  { id: 't44', date: '2026-11-07', merchant: '拼多多', category: 'misc', kind: 'expense', amount: 128, note: 'Cleaning supplies' },
  { id: 't45', date: '2026-11-14', merchant: '屈臣氏', category: 'misc', kind: 'expense', amount: 96, note: 'Shampoo and soap' },
  { id: 't46', date: '2026-11-21', merchant: '拼多多', category: 'misc', kind: 'expense', amount: 74, note: 'Batteries and tape' },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', detail: 'Six months of rent, for a rainy day', target: 20000, saved: 12400 },
  { id: 'g2', name: 'Chengdu family trip', detail: 'Spring Festival week, trains and pandas', target: 6000, saved: 2150 },
  { id: 'g3', name: 'New washing machine', detail: 'The old one leaks — replace before winter', target: 3200, saved: 2880 },
];

export function seedState() {
  return {
    household: 'The Chen Family',
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  };
}

function storageAvailable() {
  try {
    const probe = '__hearth_probe__';
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.goals)) return seedState();
    return parsed;
  } catch {
    // Private mode, disabled storage, or a bad save: show the seed ledger.
    return seedState();
  }
}

export function saveState(state) {
  if (!storageAvailable()) return false;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function resetState() {
  try { localStorage.removeItem(STORE_KEY); } catch { /* storage unavailable */ }
  return seedState();
}

export function money(n) {
  return '¥' + Math.round(n).toLocaleString('en-US');
}

export function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: id, color: '#9a8a7a' };
}

export function totals(state) {
  const income = state.transactions.filter((t) => t.kind === 'income').reduce((s, t) => s + t.amount, 0);
  const spent = state.transactions.filter((t) => t.kind === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, spent, left: income - spent, rate: income ? Math.round((income - spent) / income * 100) : 0 };
}

export function spendingByCategory(state) {
  const map = new Map(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of state.transactions) {
    if (t.kind === 'expense' && map.has(t.category)) map.set(t.category, map.get(t.category) + t.amount);
  }
  return CATEGORIES.map((c) => ({ ...c, spent: map.get(c.id), budget: state.budgets[c.id] ?? c.budget }));
}

export function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function nextId(prefix, items) {
  let n = items.length + 1;
  while (items.some((i) => i.id === prefix + n)) n += 1;
  return prefix + n;
}
