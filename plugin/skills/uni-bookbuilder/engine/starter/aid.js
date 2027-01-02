// aid.js: exam aid, for looking things up during the exam. Fill in every {{...}}. Rules: references/extras.md.
// Page numbers: write {{p}} as 0 first, build, read the numbers in the PDF, write them in, build again and check them.
// No calculations in this course? Part 2 becomes "Models and theories"; each topic gets "How to use it on a case" and a sample answer.
const L = require('../../engine/blib'); const { P, N, newList, H1, H2, T, Box, Ex, gap } = L;
const AI = ' ⟪AI⟫';
// one topic, always in the same order
const topic = (id, t) => { const r = newList(); return [
  H2(t.name, id), P('**Spot it:** ' + t.spot), P('**The idea:** ' + t.idea), ...t.steps.map((s, i) => N(s, r, i === 0)),
  Ex('Solved: ' + t.source, t.solved, t.point), gap(60),
  P('**Fill in with your own numbers:**', { keepNext: true }), T(t.empty[0], t.empty.slice(1), t.widths, { free: true }), gap(60),
  Box('def', 'Sentences for "explain" and "comment" questions', t.say), gap(60), Box('key', 'Traps', [{ bullets: t.traps }]), gap(80)] };
module.exports = {
  name: 'Exam Aid', subtitle: '{{Exam form, hours, date}} · for your own use',
  body: () => [
    H1('Find it fast', 'find', false),
    T(['Words in the question', 'Topic', 'Page'], [['{{how many units must be sold}}', '[{{Topic 1}}](#a1)', '{{p}}'], ['{{explain the difference between}}', '[{{Topic 1}}](#a1), sentences', '{{p}}']], [5238, 3200, 1200], { free: true }),
    H1('How to answer', 'how', true),
    T(['Step', 'What to do'], [
      ['Time', '{{180 minutes / 100 points = 1.8 minutes per point}}. Write the end time beside each question.'],
      ['Calculate', 'Formula in words, numbers in it, result with unit, one sentence about what it means.'],
      ['Explain', 'Define the term, say why, give an example from the case.'],
      ['Comment', 'Say what the number shows, whether it is good or bad, and what the firm should do.'],
      ['Stuck', 'Write the formula and the numbers you know, assume the missing one, say so, and go on.'],
      ['Before handing in', 'Every part answered? Units? Plus and minus signs? Does the result make sense?'],
    ], [2200, 7438], { labelCol: true, free: true }),
    H1('1. All definitions', 'def', true), P('One small example is used everywhere: {{a café that sells coffee at 30}}.' + AI),
    H2('First words you need'), T(['Term (other names)', 'Meaning', 'Example'], [['{{Revenue (sales, turnover)}}', '{{meaning in plain words}}', '{{example}}']], [2900, 3938, 2800], { labelCol: true, free: true }),
    H2('{{Theme}}'), T(['Term (other names)', 'Meaning', 'Example'], [['{{term}}', '{{meaning}}', '{{example}}']], [2900, 3938, 2800], { labelCol: true, free: true }),
    H1('2. All formulas', 'form', true),
    T(['To find', 'Formula in words', 'Tiny example'], [['{{Breakeven units}}', '{{Fixed costs / contribution margin per unit}}', '{{1,000 / 10 = 100 units}}']], [2400, 4438, 2800], { labelCol: true, free: true }),
    H1('3. Topics in depth', 'top', true),
    ...topic('a1', {
      name: '{{Topic 1}}', spot: '{{words or data that tell you it is this topic}}', idea: '{{one or two plain sentences}}' + AI,
      steps: ['{{First step}}', '{{Second step}}', '{{Third step}}'],
      source: '{{old exam, year, question}}', solved: ['{{all given numbers}}', { calc: '{{step = ... = result}}' }], point: '{{what to notice}}',
      empty: [['{{Line}}', '{{Product A}}', '{{Product B}}'], ['{{Price}}', '', ''], ['{{Result}}', '', '']], widths: [3638, 3000, 3000],
      say: ['{{A full sentence to adapt: "The firm should ..., because ..."}}' + AI], traps: ['{{what goes wrong, and how to see it}}'],
    }),
    H1('4. Old exams', 'old', true), T(['Exam', 'Question', 'Points and minutes', 'Solve it with'], [['{{2024}}', '{{1}}', '{{20 points, 36 min}}', '[{{Topic 1}}](#a1), page {{p}}']], [1800, 2600, 2400, 2838], { free: true }),
    H1('5. A to Z', 'az', true), T(['Word', 'Page', 'Word', 'Page'], [['{{word}}', '{{p}}', '{{word}}', '{{p}}']], [3619, 1200, 3619, 1200], { free: true }),
  ],
};
