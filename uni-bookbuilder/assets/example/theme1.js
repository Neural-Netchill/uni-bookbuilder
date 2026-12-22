// theme1.js: EXAMPLE slim-book theme. Shows every building block. Copy the structure, never the content.
const L = require('../../engine/blib'); const { P, H2, H3, T, Box, Rule, Ex, Img, gap } = L;
const path = require('path'); const IMG = path.join(__dirname, 'img') + '/';
const SRC = '01_(03 Sep) Lecture 1 Introduction.pdf';
module.exports = {
  n: 1, id: 't1', title: 'Costs and breakeven',
  sub: 'Lecture 1 (3 Sep, Exercise Class 1: 1-1)',
  minute: [ // 3-5 bullets: what someone must know if they read nothing else
    '**Variable cost** changes in total with volume; **fixed cost** does not.',
    'The **contribution margin** (price − variable cost per unit) first pays the fixed costs, then becomes profit.',
    '**Breakeven** is the volume where profit is zero.',
  ],
  lastH2: 2, // number of the last H2 below: "Typical mistakes" becomes 1.3 and "Connections" 1.4
  body: () => [
    H2('1.1 How costs behave', 't1_costs'),
    P('Think of a food truck: the permit costs the same on a quiet day, the bread does not. ⟪AI⟫'),
    T(['Term', 'Meaning'], [
      ['Variable cost', 'Total changes in proportion to volume'],
      ['Fixed cost', 'Total stays the same within the **relevant range**'],
    ], [2800, 6838], { labelCol: true }), gap(60),
    ...Img(IMG + 'l1_costgraph.png', 'Total cost: fixed part plus variable part. Source: ' + SRC + ', slide 6.', 'Graph of total cost against units', 380),
    Rule('A fixed cost per unit is NOT fixed: it falls when volume rises.'), gap(90),
    H2('1.2 Breakeven', 't1_be'),
    Box('formula', 'Breakeven formulas', [{ calc: 'CM per unit = price − variable cost per unit' }, { calc: 'Breakeven units = fixed costs / CM per unit' }]), gap(80),
    Ex('The lecture’s example (slide 12)', ['Price 50, variable cost 30, fixed costs 800,000.', { calc: 'CM = 50 − 30 = 20' }, { calc: 'Breakeven = 800,000 / 20 = 40,000 units' }], 'Every unit after number 40,000 adds 20 of profit.'), gap(100),
    H3('Exercise Class 1'),
    Ex('1-1 Breakeven and target profit', ['Price 25, variable cost 15, fixed costs 60,000; target profit 20,000.', { calc: 'Breakeven = 60,000 / 10 = 6,000;  target = 80,000 / 10 = 8,000 units' }], 'Add the target to the fixed costs, not to the CM.'), gap(100),
  ],
  mistakes: ['Dividing by the price instead of the CM.', 'Treating fixed cost per unit as constant.'],
  connections: [['Case 1', 'Uses breakeven to compare two locations'], ['↔ Another course, lecture 11', 'Budgets use the same split of costs ⟪AI⟫']],
  main: 'Lecture 1 (Cost behaviour, Breakeven, Exercise Class 1).',
};
