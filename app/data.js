// Hearth Budget — sample data.
//
// One household, two months. Every total the site shows is computed from
// the transactions below, so the figures always add up. Amounts are in US
// dollars and are examples based on typical U.S. household prices for
// November 2026, not any real family's bank statement.

export const HOUSEHOLD = {
  name: 'The Alvarez family',
  members: '2 adults, 2 kids',
  note: 'Sample data — figures are examples based on typical U.S. household prices, November 2026.',
};

export const MONTHS = [
  { id: '2026-11', label: 'November 2026' },
  { id: '2026-10', label: 'October 2026' },
];

// category: [label, colour, monthly budget in USD]
export const CATEGORIES = {
  housing: ['Housing', '#7a5c3e', 1850],
  groceries: ['Groceries', '#2e7d4f', 700],
  utilities: ['Utilities', '#4a7fb5', 260],
  transport: ['Transport', '#8a6fc0', 400],
  dining: ['Dining out', '#c96f4a', 180],
  childcare: ['Childcare', '#d9a441', 650],
  health: ['Health', '#c05a7e', 200],
  entertainment: ['Entertainment', '#5a9e9e', 150],
  clothing: ['Clothing', '#7a8ba0', 75],
  subscriptions: ['Subscriptions', '#9a6fb0', 45],
  household: ['Household', '#6b8e5a', 80],
  personal: ['Personal', '#b07a45', 150],
  savings: ['Savings', '#1f4d3a', 0],
};

export const INCOME_CATEGORIES = {
  salary: 'Salary',
  freelance: 'Freelance',
  interest: 'Interest',
  other: 'Other income',
};

// id, date, description, category, type, amount. Savings moves are type
// "expense" with category "savings": the site counts them as savings, not
// spending, so the month's leftover is income minus spending minus savings.
export const TRANSACTIONS = [
  // ---- November 2026 ----
  { id: 'n01', date: '2026-11-01', desc: 'Paycheck — Maya Alvarez', cat: 'salary', type: 'income', amount: 2950.0 },
  { id: 'n02', date: '2026-11-01', desc: 'Rent — Maple Court Apartments', cat: 'housing', type: 'expense', amount: 1850.0 },
  { id: 'n03', date: '2026-11-01', desc: 'After-school program — Bright Minds', cat: 'childcare', type: 'expense', amount: 650.0 },
  { id: 'n04', date: '2026-11-02', desc: 'Whole Foods Market', cat: 'groceries', type: 'expense', amount: 142.6 },
  { id: 'n05', date: '2026-11-02', desc: 'Spotify', cat: 'subscriptions', type: 'expense', amount: 10.99 },
  { id: 'n06', date: '2026-11-03', desc: 'Shell — gas', cat: 'transport', type: 'expense', amount: 52.0 },
  { id: 'n07', date: '2026-11-04', desc: 'Home Depot — shelf brackets', cat: 'household', type: 'expense', amount: 58.2 },
  { id: 'n08', date: '2026-11-05', desc: 'City Power — electric', cat: 'utilities', type: 'expense', amount: 86.4 },
  { id: 'n09', date: '2026-11-06', desc: 'CVS Pharmacy', cat: 'health', type: 'expense', amount: 34.8 },
  { id: 'n10', date: '2026-11-07', desc: "Tony's Pizza", cat: 'dining', type: 'expense', amount: 38.5 },
  { id: 'n11', date: '2026-11-08', desc: 'Freelance — logo design', cat: 'freelance', type: 'income', amount: 1500.0 },
  { id: 'n12', date: '2026-11-08', desc: 'Movie night — AMC', cat: 'entertainment', type: 'expense', amount: 52.0 },
  { id: 'n13', date: '2026-11-09', desc: "Trader Joe's", cat: 'groceries', type: 'expense', amount: 118.4 },
  { id: 'n14', date: '2026-11-10', desc: 'MetroCard monthly', cat: 'transport', type: 'expense', amount: 127.0 },
  { id: 'n15', date: '2026-11-11', desc: 'iCloud storage', cat: 'subscriptions', type: 'expense', amount: 9.99 },
  { id: 'n16', date: '2026-11-12', desc: 'Great Clips — haircut', cat: 'personal', type: 'expense', amount: 45.0 },
  { id: 'n17', date: '2026-11-13', desc: 'Dentist copay — Bright Smile Dental', cat: 'health', type: 'expense', amount: 75.0 },
  { id: 'n18', date: '2026-11-14', desc: 'Thai takeout — Bangkok Kitchen', cat: 'dining', type: 'expense', amount: 46.2 },
  { id: 'n19', date: '2026-11-15', desc: 'Paycheck — Maya Alvarez', cat: 'salary', type: 'income', amount: 2950.0 },
  { id: 'n20', date: '2026-11-15', desc: "Kids' shoes — Foot Locker", cat: 'clothing', type: 'expense', amount: 89.0 },
  { id: 'n21', date: '2026-11-16', desc: 'Costco', cat: 'groceries', type: 'expense', amount: 186.75 },
  { id: 'n22', date: '2026-11-17', desc: 'Shell — gas', cat: 'transport', type: 'expense', amount: 48.5 },
  { id: 'n23', date: '2026-11-17', desc: 'The New York Times', cat: 'subscriptions', type: 'expense', amount: 12.0 },
  { id: 'n24', date: '2026-11-18', desc: 'City Water', cat: 'utilities', type: 'expense', amount: 42.1 },
  { id: 'n25', date: '2026-11-19', desc: 'Netflix', cat: 'entertainment', type: 'expense', amount: 15.99 },
  { id: 'n26', date: '2026-11-20', desc: 'Interest — savings account', cat: 'interest', type: 'income', amount: 12.0 },
  { id: 'n27', date: '2026-11-20', desc: 'Cleaning supplies — Target', cat: 'household', type: 'expense', amount: 24.6 },
  { id: 'n28', date: '2026-11-21', desc: 'Blue Bottle Coffee', cat: 'dining', type: 'expense', amount: 18.75 },
  { id: 'n29', date: '2026-11-22', desc: 'Gym — Planet Fitness', cat: 'health', type: 'expense', amount: 45.0 },
  { id: 'n30', date: '2026-11-23', desc: 'Farmers market', cat: 'groceries', type: 'expense', amount: 64.2 },
  { id: 'n31', date: '2026-11-24', desc: 'Geico — car insurance', cat: 'transport', type: 'expense', amount: 112.0 },
  { id: 'n32', date: '2026-11-24', desc: 'Birthday gift — Aunt Rosa', cat: 'personal', type: 'expense', amount: 60.0 },
  { id: 'n33', date: '2026-11-25', desc: 'City Gas', cat: 'utilities', type: 'expense', amount: 48.9 },
  { id: 'n34', date: '2026-11-26', desc: 'Barnes & Noble — books', cat: 'entertainment', type: 'expense', amount: 28.4 },
  { id: 'n35', date: '2026-11-27', desc: 'Whole Foods Market', cat: 'groceries', type: 'expense', amount: 96.3 },
  { id: 'n36', date: '2026-11-28', desc: 'Five Guys', cat: 'dining', type: 'expense', amount: 42.9 },
  { id: 'n37', date: '2026-11-28', desc: 'Internet — Spectrum', cat: 'utilities', type: 'expense', amount: 65.0 },
  { id: 'n38', date: '2026-11-30', desc: 'Transfer to emergency fund', cat: 'savings', type: 'expense', amount: 1100.0 },
  // ---- October 2026 ----
  { id: 'o01', date: '2026-10-01', desc: 'Paycheck — Maya Alvarez', cat: 'salary', type: 'income', amount: 2950.0 },
  { id: 'o02', date: '2026-10-01', desc: 'Rent — Maple Court Apartments', cat: 'housing', type: 'expense', amount: 1850.0 },
  { id: 'o03', date: '2026-10-01', desc: 'After-school program — Bright Minds', cat: 'childcare', type: 'expense', amount: 650.0 },
  { id: 'o04', date: '2026-10-03', desc: 'Whole Foods Market', cat: 'groceries', type: 'expense', amount: 158.3 },
  { id: 'o05', date: '2026-10-07', desc: 'Shell — gas', cat: 'transport', type: 'expense', amount: 55.0 },
  { id: 'o06', date: '2026-10-10', desc: "Trader Joe's", cat: 'groceries', type: 'expense', amount: 132.75 },
  { id: 'o07', date: '2026-10-12', desc: 'City Power — electric', cat: 'utilities', type: 'expense', amount: 92.15 },
  { id: 'o08', date: '2026-10-15', desc: 'Paycheck — Maya Alvarez', cat: 'salary', type: 'income', amount: 2950.0 },
  { id: 'o09', date: '2026-10-15', desc: 'Freelance — website', cat: 'freelance', type: 'income', amount: 1200.0 },
  { id: 'o10', date: '2026-10-17', desc: 'Costco', cat: 'groceries', type: 'expense', amount: 201.4 },
  { id: 'o11', date: '2026-10-20', desc: 'MetroCard monthly', cat: 'transport', type: 'expense', amount: 127.0 },
  { id: 'o12', date: '2026-10-22', desc: 'Olive Garden', cat: 'dining', type: 'expense', amount: 68.4 },
  { id: 'o13', date: '2026-10-24', desc: 'Internet — Spectrum', cat: 'utilities', type: 'expense', amount: 65.0 },
  { id: 'o14', date: '2026-10-27', desc: 'CVS Pharmacy', cat: 'health', type: 'expense', amount: 41.2 },
  { id: 'o15', date: '2026-10-30', desc: 'Transfer to emergency fund', cat: 'savings', type: 'expense', amount: 1000.0 },
];

// Savings goals: saved amounts are the running totals, including the
// monthly transfers above.
export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 8000, saved: 5400, note: '3 months of essential spending' },
  { id: 'g2', name: 'Family vacation', target: 2400, saved: 1150, note: 'Beach trip next summer' },
  { id: 'g3', name: 'New car', target: 12000, saved: 2300, note: 'Replace the 2012 sedan' },
];

// Monthly aggregates for June–September 2026 (sample). October and
// November are computed from the transactions above and must match.
export const TREND = [
  { month: '2026-06', label: 'Jun', income: 7050, spending: 4210 },
  { month: '2026-07', label: 'Jul', income: 7100, spending: 4980 },
  { month: '2026-08', label: 'Aug', income: 7250, spending: 4450 },
  { month: '2026-09', label: 'Sep', income: 7100, spending: 4620 },
  { month: '2026-10', label: 'Oct', income: 7100, spending: 3441.2 },
  { month: '2026-11', label: 'Nov', income: 7412, spending: 4397.47 },
];
