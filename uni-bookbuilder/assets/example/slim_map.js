// slim_map.js: theme map, formula/model sheet and connection map of the slim book.
const L = require('../../engine/blib'); const { P, T, Box, gap } = L;
module.exports = {
  themeRows: { t1: ['L1', 'Exercise Class 1; Case 1'] },                 // theme id: [lectures and readings, exercises/cases/old exams]
  lectureRows: [['L1 · Introduction, breakeven', '3 Sep', 'T1']],        // every lecture must appear, also cancelled ones
  sheetTitle: 'Formula sheet',                                           // 'Model sheet' for conceptual courses
  sheet: () => [Box('formula', 'T1 · Breakeven', [{ calc: 'Breakeven units = fixed costs / CM per unit' }]), gap(60)],
  connections: () => [P('How the themes, extra material and other courses fit together. ↔ = another course.'), T(['From', 'To', 'Why'], [['T1', 'Case 1', 'Breakeven decides the location']], [2400, 3000, 4238], { free: true })],
};
