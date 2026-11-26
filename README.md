[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/chuxi041118/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/chuxi041118/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Hearth — Household Budget

Hearth — a household budget site that runs offline: track spending, set category budgets, save toward goals and see where the money goes.

A family of four, one ledger, one month. Hearth ships with the Chen family's real November 2026 books — ¥18,500 in, ¥12,491 out, ¥6,009 left over — and every figure on screen is computed live from that ledger, so nothing can drift out of sync.

## What it does

- **Overview** — income, spending and what's left, the month's budget at a glance, where the money went, savings goals and the latest spending.
- **Transactions** — record a transaction, edit or delete it, filter by category or type, search by merchant. Adding one updates every total on the site.
- **Budgets** — ten monthly envelopes (housing, groceries, utilities, transport, kids, health, dining out, fun, clothing, daily goods). Each shows spent vs. planned with a progress bar; overspending turns red. Budgets are editable and save.
- **Goals** — three savings goals with progress bars and a deposit box each, plus a form to start a new goal.
- **Reports** — spending by category (donut chart), spending for June–November (bar chart), biggest single spend, top category, average day and savings rate, and every category ranked with its share.
- **Settings** — rename the household, download the ledger as JSON, or reset to the original November seed data.

Everything is stored in the browser with `localStorage`. If storage is unavailable (private mode, for example), the site still shows the seed ledger instead of breaking.

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080>.

No build step, no network requests: the site is plain static files under `app/` — `index.html`, `style.css`, and small modules with one job each (`data.js` seed data and storage, `charts.js` hand-drawn SVG charts, `views.js` page rendering, `main.js` routing and wiring).

## License

MIT — see [LICENSE](LICENSE).

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
