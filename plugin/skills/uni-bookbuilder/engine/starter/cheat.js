// cheat.js: cheat sheet, 1 or 2 pages. Everything on it is also in the slim book. Fill in every {{...}}; delete a part that the course does not have.
const L = require('../../engine/blib'); const { P, H2, T, Box, gap } = L;
module.exports = {
  name: 'Cheat Sheet', subtitle: '{{the exam in one line: form, hours, date}}', margin: 700, size: 17,
  body: () => [
    H2('Formulas'), T(['To find', 'Formula', 'Use it when'], [['{{name}}', '⟦{{Result = top / bottom}}⟧', '{{words in the question}}']], [2400, 4438, 2800], { labelCol: true, free: true }),
    H2('Words that are easy to mix up'), T(['This', 'Not this', 'The difference'], [['{{term}}', '{{term}}', '{{one short sentence}}']], [2200, 2200, 5238], { labelCol: true, free: true }),
    H2('Models'), T(['Model', 'Parts', 'Use it to'], [['{{name (author)}}', '{{parts}}', '{{purpose}}']], [2400, 4438, 2800], { labelCol: true, free: true }),
    H2('Steps for the typical question'), P('**{{Question type}}:** {{1) ... 2) ... 3) ...}}'), gap(40),
    Box('key', 'Most common mistakes', [{ bullets: ['{{mistake, and the right way}}', '{{...}}', '{{...}}'] }]),
  ],
};
