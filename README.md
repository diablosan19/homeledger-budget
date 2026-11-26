# HomeLedger — Household Budget Studio

[![Best Household Budget Site](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/diablosan19/homeledger-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/diablosan19/homeledger-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

HomeLedger is a household budget studio for one family and one month: a
dashboard, a budget planner with a live 50/30/20 check, a transaction
ledger, savings goals with a finish-date calculator, and a bills page with
a what-if panel. Built for the make.fun
**best-household-budget-site** bounty. It is a static site — open
`app/index.html` in any browser and it works with no network request.

## What it shows

- **Dashboard** — monthly income, spending, savings rate and money still
  to spend; a spending-by-category donut, cash-flow bars, the next four
  bills and the latest activity.
- **Budget planner** — a monthly limit per category with a progress bar,
  an editable income figure that recomputes everything, and a live
  50/30/20 check (needs 48%, wants 10%, savings 18% — short of the 20%
  target by $120 a month, honestly shown).
- **Transactions** — 29 realistic household transactions totalling
  $3,262, with a category filter, text search, and an add-transaction
  form that appends to the list and updates every total on the site.
- **Savings goals** — emergency fund ($7,450 of $12,000), family holiday
  ($1,980 of $3,600) and school fees ($960 of $2,400), plus a calculator:
  pick a goal and a monthly contribution and it gives the months to go
  and the finish month.
- **Bills & what-if** — ten recurring bills totalling $3,447.99 with due
  dates and autopay flags, and sliders that show the yearly effect of
  cutting dining out and raising savings.

Every figure is computed from one data file (`app/budget-data.js`), so
the dashboard totals, the planner bars and the transaction list always
agree. The first load is six small files — plain HTML, CSS and vanilla
JavaScript, no framework, no build step. The site keeps its state in the
page only: there is no account, no storage and no network request, so it
works the same on a desktop and on a phone.

## Checking the figures

The category totals are the sums of the transactions in each category —
rent $1,500, groceries $512, utilities $186, transport $298, school
$214, health $96, dining $187, fun $122, clothing $84, home $63 — for
$3,262 spent in the month. Add a transaction on the Transactions page
and the dashboard, planner and list all move together, because they all
read the same list.

## Layout

- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to
  the output directory and writes `dossier.json` with the kit's library.
- `app/index.html` — the page shell and navigation.
- `app/style.css` — the warm paper-and-terracotta design, responsive.
- `app/budget-data.js` — the household's figures: income, categories,
  transactions, bills and goals.
- `app/charts.js` — the donut, cash-flow bars and progress bars (SVG).
- `app/views.js` — one render function per section.
- `app/main.js` — hash routing, shared state and control wiring.
- `screenshots/` — four renders of the running site, the dashboard
  first, one at phone size.

## Run it

Serve `app/` with any static server, or open `app/index.html` directly.
To build the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
