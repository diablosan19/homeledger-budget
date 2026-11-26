// HomeLedger budget data: one household, November 2026.
// Every figure on every page is computed from this file, so the dashboard
// totals, the planner bars and the transaction list can never disagree.
// Amounts are dollars. Category "spent" is always the sum of that
// category's transactions below; the code adds them up, it never hard-codes
// a spent figure.

export const MONTH_LABEL = 'November 2026';

export const DEFAULT_INCOME = 6800;

export const SAVINGS_TARGET = 1240;

export const CATEGORIES = [
  { id: 'rent',      name: 'Rent & housing', limit: 1500, group: 'needs' },
  { id: 'groceries', name: 'Groceries',      limit: 640,  group: 'needs' },
  { id: 'utilities', name: 'Utilities',      limit: 220,  group: 'needs' },
  { id: 'transport', name: 'Transport',      limit: 360,  group: 'needs' },
  { id: 'school',    name: 'School & kids',  limit: 380,  group: 'needs' },
  { id: 'health',    name: 'Health',         limit: 180,  group: 'needs' },
  { id: 'dining',    name: 'Dining out',     limit: 260,  group: 'wants' },
  { id: 'fun',       name: 'Fun & streaming', limit: 160, group: 'wants' },
  { id: 'clothing',  name: 'Clothing',       limit: 140,  group: 'wants' },
  { id: 'home',      name: 'Home extras',    limit: 120,  group: 'wants' },
];

export const GROUP_RULE = { needs: 50, wants: 30, savings: 20 };

// 29 transactions. Per-category sums: rent 1500, groceries 512,
// utilities 186, transport 298, school 214, health 96, dining 187,
// fun 122, clothing 84, home 63. Total spent: $3,262.
export const TRANSACTIONS = [
  { date: 'Nov 1',  name: 'Monthly rent — Maple Court Apt 4B', category: 'rent',      amount: 1500.00 },
  { date: 'Nov 2',  name: 'GreenMart weekly shop',            category: 'groceries', amount: 86.40 },
  { date: 'Nov 3',  name: 'City transit pass — December',      category: 'transport', amount: 120.00 },
  { date: 'Nov 4',  name: 'School lunch money — Mia',          category: 'school',    amount: 50.00 },
  { date: 'Nov 5',  name: 'GreenMart weekly shop',            category: 'groceries', amount: 124.75 },
  { date: 'Nov 6',  name: 'Fuel — Shell on Route 9',           category: 'transport', amount: 52.00 },
  { date: 'Nov 7',  name: 'Saturday dinner — Casa Verde',      category: 'dining',    amount: 42.80 },
  { date: 'Nov 8',  name: 'StreamPlus monthly subscription',   category: 'fun',       amount: 14.99 },
  { date: 'Nov 9',  name: 'Pharmacy — cold medicine',          category: 'health',    amount: 45.00 },
  { date: 'Nov 10', name: 'GreenMart weekly shop',             category: 'groceries', amount: 92.10 },
  { date: 'Nov 11', name: 'Electric bill — City Power',        category: 'utilities', amount: 96.40 },
  { date: 'Nov 12', name: 'Kids cinema — Saturday matinee',    category: 'fun',       amount: 62.50 },
  { date: 'Nov 13', name: 'Fuel — Shell on Route 9',           category: 'transport', amount: 48.50 },
  { date: 'Nov 14', name: 'School supplies — art kit',         category: 'school',    amount: 96.00 },
  { date: 'Nov 15', name: 'Water bill — City Water',           category: 'utilities', amount: 58.00 },
  { date: 'Nov 16', name: 'GreenMart weekly shop',             category: 'groceries', amount: 132.75 },
  { date: 'Nov 17', name: 'Dentist check-up — Leo',            category: 'health',    amount: 28.50 },
  { date: 'Nov 18', name: 'Takeaway sushi — Friday night',     category: 'dining',    amount: 86.00 },
  { date: 'Nov 19', name: 'Winter jacket — Mia',               category: 'clothing',  amount: 48.00 },
  { date: 'Nov 20', name: 'Fuel — Shell on Route 9',           category: 'transport', amount: 77.50 },
  { date: 'Nov 21', name: 'Internet bill — NorthNet',          category: 'utilities', amount: 31.60 },
  { date: 'Nov 22', name: 'GreenMart weekly shop',             category: 'groceries', amount: 76.00 },
  { date: 'Nov 23', name: 'School trip deposit — science museum', category: 'school', amount: 68.00 },
  { date: 'Nov 24', name: 'Dinner with the neighbours',       category: 'dining',    amount: 58.20 },
  { date: 'Nov 25', name: 'Board game night — new game',       category: 'fun',       amount: 44.51 },
  { date: 'Nov 26', name: 'Work shirts — two pack',            category: 'clothing',  amount: 36.00 },
  { date: 'Nov 26', name: 'Light bulbs and batteries',         category: 'home',      amount: 28.75 },
  { date: 'Nov 26', name: 'Eye drops and vitamins',            category: 'health',    amount: 22.50 },
  { date: 'Nov 26', name: 'Plant pots and soil',               category: 'home',      amount: 34.25 },
];

export const BILLS = [
  { name: 'Rent — Maple Court Apt 4B',      amount: 1500.00, due: 'Dec 1',  autopay: true },
  { name: 'Savings autopay — emergency fund', amount: 1240.00, due: 'Dec 2', autopay: true },
  { name: 'City transit pass',              amount: 120.00,  due: 'Dec 3',  autopay: true },
  { name: 'School fees — December',         amount: 180.00,  due: 'Dec 5',  autopay: false },
  { name: 'StreamPlus subscription',        amount: 14.99,   due: 'Dec 8',  autopay: true },
  { name: 'Electric — City Power',          amount: 96.40,   due: 'Dec 12', autopay: true },
  { name: 'Water — City Water',             amount: 58.00,   due: 'Dec 15', autopay: true },
  { name: 'Internet — NorthNet',            amount: 31.60,   due: 'Dec 18', autopay: true },
  { name: 'Health insurance premium',       amount: 145.00,  due: 'Dec 20', autopay: true },
  { name: 'Mobile phone — family plan',     amount: 62.00,   due: 'Dec 22', autopay: true },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund',   note: 'Six months of essentials, kept in a separate account.', target: 12000, saved: 7450 },
  { id: 'holiday',   name: 'Family holiday',   note: 'Two weeks by the coast next summer, flights included.', target: 3600,  saved: 1980 },
  { id: 'school',    name: 'School fees fund', note: 'Next term fees plus books and the spring trip.',        target: 2400,  saved: 960 },
];

// Sum what the household actually spent in a category this month.
export function spentByCategory(transactions, categoryId) {
  let total = 0;
  for (const t of transactions) {
    if (t.category === categoryId) total += t.amount;
  }
  return Math.round(total * 100) / 100;
}

// Total of every transaction in the list.
export function totalSpent(transactions) {
  let total = 0;
  for (const t of transactions) total += t.amount;
  return Math.round(total * 100) / 100;
}

// Monthly total of the recurring bills list.
export function totalBills(bills) {
  let total = 0;
  for (const b of bills) total += b.amount;
  return Math.round(total * 100) / 100;
}

// Months to reach a goal at a fixed monthly contribution.
export function monthsToGoal(goal, monthly) {
  if (monthly <= 0) return null;
  const left = goal.target - goal.saved;
  if (left <= 0) return 0;
  return Math.ceil(left / monthly);
}
