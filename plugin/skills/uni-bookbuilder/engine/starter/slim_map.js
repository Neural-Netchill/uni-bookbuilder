// slim_map.js: where every lecture went, the formula or model sheet, and the connection map. Fill in every {{...}}.
const L = require('../../engine/blib'); const { P, T, Box, gap } = L;
module.exports = {
  themeRows: { t1: ['{{L1, L2}}', '{{Exercise Class 1; old exam 2024 q1}}'] },     // one line per theme
  lectureRows: [['{{L1 · title}}', '{{3 Sep}}', '{{T1}}']],                         // every lecture, cancelled ones too
  sheetTitle: 'Formula sheet',                                                      // conceptual course: 'Model sheet'
  sheet: () => [Box('formula', '{{T1 · name}}', [{ calc: '{{Result = top / bottom}}' }]), gap(60)],
  connections: () => [P('How the themes, extra material and other courses fit together. ↔ = another course.'), T(['From', 'To', 'Why'], [['{{T1}}', '{{T2}}', '{{reason}}']], [2400, 3000, 4238], { free: true })],
};
