// lec1.js: EXAMPLE lecture module. Shows every building block. Copy its structure, never its content.
const L = require('../../engine/blib');
const { P, B, N, newList, H1, H2, H3, T, Box, Manual, calc, fr, Img, TAccounts, ExNote, gap, back } = L;
const path = require('path');
const IMG = path.join(__dirname, 'img') + '/';
const SRC = '01_(03 Sep) Lecture 1 Introduction.pdf';         // real file name in the Lectures folder
const EX = '01a_(03 Sep) Exercise Class 1.pdf';              // real file name in the Exercises folder
const AI = ' ⟪AI⟫';
const E = { // equations of this lecture (parts for {eq})
  cm: ['CM per unit = Selling price − Variable cost per unit'],
  be: ['Breakeven units = ', fr('Fixed costs', 'CM per unit')],
};

function body() {
  const k = [];
  k.push(H1('Lecture 1 · 3 Sep 2026', 's1', true));
  k.push(Box('key', 'In this lecture', [
    'Topic: **Cost behaviour and breakeven** (slides 1–20 of ' + SRC + '). Exercise Class 1 (' + EX + ') follows the lecture.',
    '**Big picture:** costs that change with volume and costs that do not decide when a product starts to earn money.',
    'Jump to: [Cost behaviour](#s1_costs) · [Breakeven](#s1_be) · [Exercise Class 1](#s1_ex) · [Questions raised in the lecture](#s1_questions) · [Takeaways](#s1_take) · [Your own notes](#s1_manual)',
  ]));
  k.push(gap(60));
  k.push(Box('key', 'Gaps and differences in the course files (read this once)', [{ bullets: [
    '**Slide numbers.** The PDF has a cover page, so slide n = PDF page n + 1. This book uses the printed slide numbers.',
    '**Slide 12 typo.** The slide writes 4,000 units in the text and 40,000 in the table; the table is right (my check).',
  ] }]));
  k.push(gap(60));

  // ---------------- topic 1
  k.push(H2('Cost behaviour', 's1_costs'));
  k.push(P('Slides 2–9 sort costs by how they react to volume. This is the base for everything else in the course.', { keepNext: true }));
  k.push(T(['Cost type', 'Behaviour (slide 4)', 'Example on the slide'], [
    ['[Variable cost](#g_l1_variable)', 'Total changes in proportion to volume', 'Materials per unit'],
    ['[Fixed cost](#g_l1_fixed)', 'Total stays the same within the relevant range', 'Rent'],
  ], [2400, 4000, 3238], { labelCol: true }));
  k.push(gap(60));
  const ref = newList();
  k.push(N('Identify the cost object.', ref, true));
  k.push(N('Classify each cost as variable or fixed.', ref));
  k.push(...Img(IMG + 'l1_costgraph.png', 'Total cost line: fixed part plus variable part. Source: ' + SRC + ', slide 6.', 'Graph of total cost against units', 420));
  k.push(Box('key', 'Typical confusion', ['A fixed cost per unit is NOT fixed: it falls when volume rises (slide 8).']));
  k.push(gap(60));

  // ---------------- topic 2
  k.push(H2('Breakeven', 's1_be'));
  k.push(P('Slides 10–20 use the [contribution margin](#g_l1_cm) to find the volume where profit is zero.', { keepNext: true }));
  k.push(Box('formula', 'Breakeven (slide 11)', [{ eq: E.cm }, { eq: E.be }]));
  k.push(gap(60));
  k.push(P('**Slide example (slide 12):** price 50, variable cost 30, fixed costs 800,000.', { keepNext: true }));
  k.push(...calc('CM per unit = 50 − 30 = 20', 'Breakeven units = 800,000 / 20 = 40,000 units'));
  k.push(P('Check: 40,000 × 20 = 800,000 = fixed costs, so profit is zero ✓.', { spacing: { before: 60, after: 100 } }));
  k.push(TAccounts([{ name: 'Cash', left: [['Sales', '2,000']], right: [['Costs', '1,600']], bal: 'End. 400' }]));
  k.push(gap(60));

  // ---------------- exercise class
  k.push(H2('Exercise Class 1 · Problem 1-1', 's1_ex'));
  k.push(P('One problem from the sheet (' + EX + '). The teacher’s solution file agrees with my solution.'));
  k.push(T(['Problem', 'Topic', 'Problem', 'Solution'], [['1-1', 'Breakeven and target profit', '[Open](#ex_l1_1_1)', '[Open](#sol_l1_1_1)']], [1200, 5238, 1600, 1600], { labelCol: true }));
  k.push(H3('Problem 1-1 · Breakeven and target profit', 'ex_l1_1_1'));
  k.push(P('Price 25, variable cost 15, fixed costs 60,000. (1) Breakeven units. (2) Units for an operating income of 20,000.'));
  k.push(ExNote({ tests: 'Breakeven and target volume.', logic: '1) CM per unit. 2) Fixed costs ÷ CM. 3) Add the target to the fixed costs.', watch: 'The target is added to the fixed costs, not to the CM.', theory: [['Breakeven', 's1_be'], ['Formulas', 'f_l1_cvp'], ['Contribution margin', 'g_l1_cm']] }));
  k.push(gap(60));
  k.push(H3('Solution 1-1', 'sol_l1_1_1'));
  k.push(...calc('(1) CM = 25 − 15 = 10;  breakeven = 60,000 / 10 = 6,000 units', '(2) Units = (60,000 + 20,000) / 10 = 8,000 units'));
  k.push(P('← Back to [problem 1-1](#ex_l1_1_1) · [Exercise list](#s1_ex)', { spacing: { before: 60, after: 120 } }));

  // ---------------- questions
  k.push(H2('Questions raised in the lecture', 's1_questions'));
  k.push(Box('key', 'Slide 15: Is rent always a fixed cost?', ['**Question on the slide:** Is rent always fixed?', '**Hint on the slides:** none.', 'Answer hint: only within the relevant range; a second warehouse makes it step up.' + AI]));
  k.push(gap(60));

  // ---------------- end of lecture
  k.push(H2('Lecture 1 takeaways', 's1_take'));
  k.push(Box('key', 'Remember', [{ bullets: ['Variable vs fixed is about TOTAL cost.', 'Breakeven units = fixed costs ÷ CM per unit.'] }]));
  k.push(gap(60));
  k.push(P('Go to the Living Resources: [Glossary](#lr_glossary) · [Formulas](#lr_formulary) · [Edge cases](#lr_edge) · [Exam practice](#lr_practice) · [Examples](#lr_examples)'));
  k.push(H2('Your own notes (Lecture 1)', 's1_manual'));
  k.push(P('These boxes are yours. The AI leaves them empty and never fills or aggregates them.', { keepNext: true }));
  k.push(Manual('Active recall'));
  k.push(gap(60));
  k.push(Manual('Knowledge gaps'));
  k.push(gap(60));
  return k;
}

module.exports = {
  n: 1, id: 's1', title: 'Lecture 1 · 3 Sep 2026',
  index: [['Cost behaviour', 's1_costs'], ['Breakeven', 's1_be'], ['Exercise Class 1 · Problem 1-1', 's1_ex'], ['Questions raised in the lecture', 's1_questions'], ['Lecture 1 takeaways', 's1_take'], ['Your own notes', 's1_manual']],
  practiceLabel: 'L1',
  exClassName: 'Exercise Class 1',
  solLinks: '[1-1](#sol_l1_1_1)',
  body,
  glossary: [ // [key without g_, term, definition, back anchor, back label]
    ['l1_variable', 'Variable cost', 'A cost whose total changes in proportion to volume (slide 4).', 's1_costs', 'Lecture 1, cost behaviour'],
    ['l1_fixed', 'Fixed cost', 'A cost whose total stays the same within the relevant range (slide 4).', 's1_costs', 'Lecture 1, cost behaviour'],
    ['l1_cm', 'Contribution margin (CM)', 'Selling price minus variable cost per unit (slide 11).', 's1_be', 'Lecture 1, breakeven'],
  ],
  cross: ['**Another course, lecture 11:** budgets use the same split of fixed and variable costs. ⟪AI⟫'],
  formulary: () => [H3('Breakeven formulas', 'f_l1_cvp'), Box('formula', 'Lecture 1', [{ eq: E.cm }, { eq: E.be }]), back('s1_be', 'Lecture 1, breakeven')],
  edge: ['**Fixed per unit is not fixed.** Fixed cost per unit falls when volume rises (slide 8).'],
  practice: [
    { n: 1, id: 'l1p1', title: 'L1 practice 1 · Breakeven', text: 'Price 40, variable cost 25, fixed costs 30,000. Find the breakeven units.', sol: ['CM = 40 − 25 = 15', 'Breakeven = 30,000 / 15 = 2,000 units'] },
    { n: 2, id: 'l1p2', title: 'L1 practice 2 · Cost type', text: ['Which cost is variable?', 'A. Rent', 'B. Materials per unit', 'C. Insurance', 'D. Depreciation'], sol: ['Correct answer: B', 'Why: its total changes with volume.', 'Typical mistake: D; straight-line depreciation is fixed.'] },
  ],
  examples: ['**Bakery:** flour is variable, the oven lease is fixed. ⟪AI⟫'],
};
