// lec@@N@@.js: lecture @@N@@ of the main book. Fill in every {{...}}; the build stops while one is left. Rules: references/main-book.md.
// Order of work: 1) notes per 3-6 slides  2) the topics below, one at a time  3) exercises  4) questions, takeaways  5) the lists at the end  6) book.py coverage
// A block you do not need (no exercise class, no reading): delete it, also in `index`. More topics: copy topic 1.
const L = require('../../engine/blib');
const { P, B, N, newList, H1, H2, H3, T, Box, Manual, calc, fr, Img, TAccounts, ExNote, gap, back } = L;
const path = require('path'); const IMG = path.join(__dirname, 'img') + '/';
const SRC = '{{real file name of the slides}}', EX = '{{real file name of the exercise sheet}}', AI = ' ⟪AI⟫';
const TITLE = 'Lecture @@N@@ · {{3 Sep 2026}}';

function body() {
  return [
    H1(TITLE, 's@@N@@', true),
    Box('key', 'In this lecture', [
      'Topic: **{{the course’s own title}}** (slides {{1–40}} of ' + SRC + ').',
      '**Big picture:** {{one or two sentences: what problem does this lecture solve, and why does it matter?}}',
      'Jump to: [{{Topic 1}}](#s@@N@@_a) · [{{Topic 2}}](#s@@N@@_b) · [Exercises](#s@@N@@_ex) · [Questions raised in the lecture](#s@@N@@_questions) · [Takeaways](#s@@N@@_take) · [Your own notes](#s@@N@@_manual)',
    ]), gap(60),
    Box('key', 'Gaps and differences in the course files (read this once)', [{ bullets: [
      '**Slide numbers.** {{printed numbers or PDF pages? a cover page?}}',
      '**{{Short name of an error, conflict or missing file}}.** {{what the file says, what is right, and that it is your check; or: no errors found}}',
    ] }]), gap(60),

    // ---- topic 1 of 4 to 8. Anchor: replace _a by a short word, everywhere in this file
    H2('{{Topic 1}}', 's@@N@@_a'),
    P('{{Slides 2–9 ... : which slides, and why this matters for the rest.}}', { keepNext: true }),
    P('{{The idea in one plain sentence, with an everyday example.}}' + AI),
    T(['Term', 'Meaning', 'Example on the slide'], [
      ['[{{Term}}](#g_l@@N@@_term1)', '{{meaning, in the course’s sense}}', '{{example, slide n}}'],
      ['{{Term}}', '{{meaning}}', '{{example}}'],
    ], [2400, 4200, 3038], { labelCol: true }), gap(60),
    Box('key', 'Typical confusion', ['{{two ideas that are easy to mix up, and how to tell them apart}}']), gap(60),

    // ---- topic 2: a method or formula with a worked example
    H2('{{Topic 2}}', 's@@N@@_b'),
    P('{{Slides 10–20 ...}}', { keepNext: true }),
    Box('formula', '{{Name of the formula}} (slide {{11}})', [{ eq: ['{{Result}} = ', fr('{{top}}', '{{bottom}}')] }]), gap(60),
    P('**Slide example (slide {{12}}):** {{all the given numbers}}.', { keepNext: true }),
    ...calc('{{what you find = 50 − 30 = 20}}', '{{next step = 800 / 20 = 40 units}}'),
    P('Check: {{a second way to see that the result is right}} ✓.', { spacing: { before: 60, after: 100 } }),
    // ...Img(IMG + 'l@@N@@_name.png', 'What it shows. Source: ' + SRC + ', slide 6.', 'One sentence that describes the picture', 480), then 1-2 sentences: how to read it
    P('← Quick reference: [{{name}}](#f_l@@N@@_main)'), gap(60),

    // ---- exercise class: one table row, problem, note and solution per problem
    H2('Exercise Class @@N@@ · {{problem numbers}}', 's@@N@@_ex'),
    P('From ' + EX + '. {{The teacher’s solution file agrees with my solution. / No solution file yet: the solutions are mine ⟪AI⟫.}}'),
    T(['Problem', 'Topic', 'Problem', 'Solution'], [['{{1-1}}', '{{topic}}', '[Open](#ex_l@@N@@_1)', '[Open](#sol_l@@N@@_1)']], [1200, 5238, 1600, 1600], { labelCol: true }),
    H3('Problem {{1-1 · Title}}', 'ex_l@@N@@_1'),
    P('{{the problem in short form: every number and every question part}}'),
    ExNote({ tests: '{{what it tests}}', logic: '{{1) first step. 2) second step. 3) ...}}', watch: '{{the mistake students make here}}', theory: [['{{Topic 2}}', 's@@N@@_b'], ['Formula', 'f_l@@N@@_main']] }), gap(60),
    H3('Solution {{1-1}}', 'sol_l@@N@@_1'),
    ...calc('{{(1) a = b − c = result}}', '{{(2) ...}}'),
    P('← Back to [the problem](#ex_l@@N@@_1) · [Exercise list](#s@@N@@_ex)', { spacing: { before: 60, after: 120 } }),

    // ---- every question, poll or discussion on the slides, one box each
    H2('Questions raised in the lecture', 's@@N@@_questions'),
    Box('key', 'Slide {{15}}: {{short question}}', ['**Question on the slide:** {{question}}', '**Hint on the slides:** {{hint, or none}}', 'Answer hint: {{2 to 4 sentences with the concepts of this lecture}}' + AI]), gap(60),

    H2('Lecture @@N@@ takeaways', 's@@N@@_take'),
    Box('key', 'Remember', [{ bullets: ['{{5 to 10 short sentences, only from this lecture}}', '{{...}}'] }]), gap(60),
    P('Go to the Living Resources: [Glossary](#lr_glossary) · [Formulas](#lr_formulary) · [Edge cases](#lr_edge) · [Exam practice](#lr_practice) · [Examples](#lr_examples)'),
    H2('Your own notes (Lecture @@N@@)', 's@@N@@_manual'),
    P('These boxes are yours. The AI leaves them empty and never fills or aggregates them.', { keepNext: true }),
    Manual('Active recall'), gap(60), Manual('Knowledge gaps'), gap(60),
  ];
}

module.exports = {
  n: @@N@@, id: 's@@N@@', title: TITLE, practiceLabel: 'L@@N@@', body,
  index: [['{{Topic 1}}', 's@@N@@_a'], ['{{Topic 2}}', 's@@N@@_b'], ['Exercise Class @@N@@', 's@@N@@_ex'], ['Questions raised in the lecture', 's@@N@@_questions'], ['Lecture @@N@@ takeaways', 's@@N@@_take'], ['Your own notes', 's@@N@@_manual']],
  exClassName: 'Exercise Class @@N@@', solLinks: '[{{1-1}}](#sol_l@@N@@_1)',          // no exercise class: delete this line
  glossary: [ // 12 to 35: every key term of the slides. [key, term, definition in 1-2 sentences, anchor of the H2 that explains it, label]
    ['l@@N@@_term1', '{{Term}}', '{{definition (slide n)}}', 's@@N@@_a', 'Lecture @@N@@, {{topic 1}}'],
  ],
  formulary: () => [ // one H3 per formula, model or list
    H3('{{Name of the formula or model}}', 'f_l@@N@@_main'), Box('formula', 'Lecture @@N@@', [{ eq: ['{{Result}} = ', fr('{{top}}', '{{bottom}}')] }]), back('s@@N@@_b', 'Lecture @@N@@, {{topic 2}}'),
  ],
  edge: ['**{{Short lead.}}** {{the trap and how to avoid it (slide n)}}'],
  practice: [ // 4 to 8, in the form of the real exam: see the table in main-book.md. Compute every number first
    { n: 1, id: 'l@@N@@p1', title: 'L@@N@@ practice 1 · {{topic}}', text: '{{a complete small case with all numbers and one clear question}}', sol: ['{{step = ... = result}}', '{{final answer in a sentence}}'] },
    { n: 2, id: 'l@@N@@p2', title: 'L@@N@@ practice 2 · {{topic}}', text: ['{{question}}', 'A. {{option}}', 'B. {{option}}', 'C. {{option}}', 'D. {{option}}'], sol: ['Correct answer: {{B}}', 'Why: {{reason}}', 'Typical mistake: {{which option, and why it looks right}}'] },
  ],
  examples: ['**{{Kind of firm or situation}}:** {{one sentence, no invented facts about a real company}}' + AI],
  cross: ['**{{Other course, lecture n}}:** {{the real link}}' + AI],                     // none: []
};
