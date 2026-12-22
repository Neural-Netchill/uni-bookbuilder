// practice.js: EXAMPLE extra (practice exam). An exam aid or a cheat sheet has the same shape; see references/extras.md.
const L = require('../../engine/blib'); const { P, H1, H2, T, Box, gap } = L;
module.exports = {
  name: 'Practice Exam', subtitle: 'Written, 2 hours, same form as the real exam. AI-generated questions.',
  body: () => [
    Box('key', 'Rules', ['Time: 2 hours. Aids: as in the exam info. Answers start on a new page. ⟪AI⟫']), gap(60),
    H2('Question 1 (30 minutes)', 'q1'), P('Price 40, variable cost 25, fixed costs 30,000. Find the breakeven units and explain what they mean.'),
    H1('Answer key', 'key', true), T(['Question', 'Answer'], [['[1](#q1)', ['CM = 15; breakeven = 2,000 units.', 'Meaning: below 2,000 units the fixed costs are not covered.', 'Source: lecture 1, slides 10–12.']]], [1400, 8238], { free: true }),
  ],
};
