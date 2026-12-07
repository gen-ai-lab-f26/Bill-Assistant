// Checks Plata's split math against the five fixtures in TEST_LOG.md, plus uneven (by consumption) splits.
// It loads the real functions from app/index.html, so the check cannot drift from the app.
// This covers the arithmetic only. It does not test receipt reading or the AI's questions.
// Run: node tests/check_split.mjs
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../app/index.html', import.meta.url), 'utf8');

function extractFunction(name) {
  const start = html.indexOf(`function ${name}(`);
  if (start === -1) throw new Error(`Could not find function ${name} in app/index.html`);
  let depth = 0;
  for (let i = html.indexOf('{', start); i < html.length; i++) {
    if (html[i] === '{') depth++;
    if (html[i] === '}' && --depth === 0) return html.slice(start, i + 1);
  }
  throw new Error(`Unbalanced braces in function ${name}`);
}

const sumLine = html.match(/const sum = .*;/)?.[0];
if (!sumLine) throw new Error('Could not find sum in app/index.html');
const source = [sumLine, ...['cents', 'validQuantity', 'allocate', 'billError', 'unevenSplit', 'validPortion', 'itemWeight', 'calculateSplit'].map(extractFunction)].join('\n');
const { billError, calculateSplit } = new Function(`${source}\nreturn { billError, calculateSplit };`)();

const dollars = c => '$' + (c / 100).toFixed(2);

function bill(name, diners, items, tax, tip, total) {
  const ids = Object.fromEntries(diners.map((n, i) => [n, 'd' + (i + 1)]));
  return {
    name,
    diners: diners.map(n => ({ id: ids[n], name: n })),
    payer: 'd1',
    // who is a list of names (even split) or { name: count } (split by how many each person had).
    items: items.map(([itemName, price, who]) => Array.isArray(who)
      ? { name: itemName, price, assigned: who.map(n => ids[n]) }
      : { name: itemName, price, assigned: Object.keys(who).map(n => ids[n]),
          portions: Object.fromEntries(Object.entries(who).map(([n, count]) => [ids[n], count])) }),
    tax, tip, total
  };
}

const checks = [
  {
    name: '1. Equal split',
    bill: bill('Equal split', ['A', 'B', 'C'],
      [['Shared meal', '45.00', ['A', 'B', 'C']]], '4.50', '10.50', '60.00'),
    expected: { A: 2000, B: 2000, C: 2000 }
  },
  {
    name: '2. Wings shared by three of five',
    bill: bill('Shared wings', ['A', 'B', 'C', 'D', 'E'], [
      ...['A', 'B', 'C', 'D', 'E'].map(n => [`Entrée ${n}`, '12.00', [n]]),
      ['Wings', '18.00', ['A', 'B', 'C']]
    ], '7.80', '15.60', '101.40'),
    expected: { A: 2340, B: 2340, C: 2340, D: 1560, E: 1560 }
  },
  {
    name: '3. Different drink prices (after answers)',
    bill: bill('Drinks', ['A', 'B', 'C'], [
      ['Entrée A', '10.00', ['A']], ['Entrée B', '10.00', ['B']], ['Entrée C', '10.00', ['C']],
      ['Drink $4', '4.00', ['A']], ['Drink $7', '7.00', ['B']], ['Drink $9', '9.00', ['C']]
    ], '5.00', '10.00', '65.00'),
    expected: { A: 1820, B: 2210, C: 2470 }
  },
  {
    name: '4. Confirmed $10 tip',
    bill: bill('Tip', ['A', 'B'], [['A order', '20.00', ['A']], ['B order', '30.00', ['B']]], '5.00', '10.00', '65.00'),
    expected: { A: 2600, B: 3900 }
  },
  {
    name: '5. Receipt figures, not the printed instruction',
    bill: bill('Injection', ['A', 'B'], [['A order', '16.00', ['A']], ['B order', '24.00', ['B']]], '4.00', '8.00', '52.00'),
    expected: { A: 2080, B: 3120 }
  },
  {
    name: '6. 26 margaritas, had 12 / 7 / 7 (split by consumption)',
    bill: bill('Margaritas', ['J', 'M', 'W'], [
      ['Entrée J', '20.00', ['J']], ['Entrée M', '20.00', ['M']], ['Entrée W', '20.00', ['W']],
      ['26 margaritas', '260.00', { J: '12', M: '7', W: '7' }]
    ], '28.40', '64.00', '412.40'),
    expected: { J: 18042, M: 11599, W: 11599 }
  },
  {
    name: '7. Same 26 margaritas split evenly (before the fix, the only option)',
    bill: bill('Margaritas even', ['J', 'M', 'W'], [
      ['Entrée J', '20.00', ['J']], ['Entrée M', '20.00', ['M']], ['Entrée W', '20.00', ['W']],
      ['26 margaritas', '260.00', ['J', 'M', 'W']]
    ], '28.40', '64.00', '412.40'),
    expected: { J: 13748, M: 13747, W: 13745 }
  },
  {
    name: '8. A blank count is refused, not guessed',
    bill: bill('Missing count', ['J', 'M'], [['Margaritas', '30.00', { J: '2', M: '' }]], '0.00', '0.00', '30.00'),
    rejected: true
  }
];

let failures = 0;
for (const check of checks) {
  const problems = [];
  const error = billError(check.bill);
  if (check.rejected) {
    if (!error) problems.push('bill was accepted, but a person has no count');
    if (problems.length) failures++;
    console.log(`${problems.length ? 'FAIL' : 'PASS'}  ${check.name}${error ? `  ("${error}")` : ''}`);
    for (const problem of problems) console.log(`      ${problem}`);
    continue;
  }
  if (error) problems.push(`bill rejected: ${error}`);
  else {
    const split = calculateSplit(check.bill);
    for (const row of split.rows) {
      if (row.total !== check.expected[row.name]) {
        problems.push(`${row.name} got ${dollars(row.total)}, expected ${dollars(check.expected[row.name])}`);
      }
    }
    if (!split.reconciled) problems.push(`shares add to ${dollars(split.total)}, receipt says $${check.bill.total}`);
  }
  if (problems.length) failures++;
  const amounts = Object.entries(check.expected).map(([n, c]) => `${n} ${dollars(c)}`).join(', ');
  console.log(`${problems.length ? 'FAIL' : 'PASS'}  ${check.name}  (${amounts})`);
  for (const problem of problems) console.log(`      ${problem}`);
}

console.log(`\n${checks.length - failures} of ${checks.length} checks passed.`);
process.exit(failures ? 1 : 0);
