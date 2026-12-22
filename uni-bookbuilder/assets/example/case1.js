// case1.js: EXAMPLE extra section (case, exercise set, simulation). Same shape as a lecture without glossary/practice.
const L = require('../../engine/blib'); const { P, H1, H2, T, Box, Manual, gap } = L;
const AI = ' ⟪AI⟫';
module.exports = {
  id: 'case1', title: 'Example case (Exercise class 2)',
  index: [['The case in short', 'case1_case'], ['Task 1', 'case1_t1'], ['Your own notes', 'case1_manual']],
  body: () => [
    H1('Example case (Exercise class 2)', 'case1', true),
    Box('key', 'Not in the course files', ['**No model answers.** Every answer below is my own proposal' + AI + ' built from [Lecture 1](#s1).']),
    gap(60),
    H2('The case in short', 'case1_case'),
    P('Source: 02a_(10 Sep) Example case.docx. Summary in my own words.'),
    H2('Task 1', 'case1_t1'),
    P('Proposed answer' + AI + '. Uses [breakeven](#s1_be).'),
    H2('Your own notes (example case)', 'case1_manual'),
    Manual('Your own notes'),
    gap(60),
  ],
};
