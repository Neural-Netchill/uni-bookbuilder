// theme@@N@@.js: one theme of the slim book, 5 to 8 pages. Fill in every {{...}}. Rules: references/slim-book.md.
const L = require('../../engine/blib'); const { P, H2, H3, T, Box, Rule, Ex, Img, gap } = L;
const path = require('path'); const IMG = path.join(__dirname, 'img') + '/';
module.exports = {
  n: @@N@@, id: 't@@N@@', title: '{{Theme title}}',
  sub: '{{Lectures 1 and 2 (3 and 10 Sep), chapter 2, Exercise Class 1}}',
  minute: ['{{3 to 5 bullets: what to know if you read nothing else. Exam terms in **bold**}}', '{{...}}', '{{...}}'],
  lastH2: 2,                                  // number of the last H2 in body
  body: () => [
    H2('@@N@@.1 {{An idea}}', 't@@N@@_a'),
    P('{{An everyday picture in one or two sentences.}} ⟪AI⟫'),
    P('{{The same idea, precisely, with the **exam term**.}}'),
    T(['Term', 'Meaning'], [['{{Term}}', '{{meaning}}'], ['{{Term}}', '{{meaning}}']], [2800, 6838], { labelCol: true }), gap(60),
    Rule('{{The one sentence to remember.}}'), gap(90),   // at most one per section

    H2('@@N@@.2 {{A method}}', 't@@N@@_b'),
    P('{{When do you use it? Which words in the question tell you?}}'),
    Box('formula', '{{Name}}', [{ calc: '{{Result = top / bottom}}' }]), gap(80),
    Ex('{{The lecture’s example (slide 12)}}', ['{{all given numbers, so that it can be solved from this card}}', { calc: '{{step = ... = result}}' }, { calc: '{{step}}' }], '{{what the example teaches}}'), gap(100),
  ],
  mistakes: ['{{3 to 6: what goes wrong, and why}}', '{{...}}', '{{...}}'],
  connections: [['{{Case, guest lecture, reading}}', '{{how it uses this theme}}'], ['↔ {{Another course, lecture n}}', '{{link}} ⟪AI⟫']],
  main: '{{Lecture 1 (topics) and Lecture 2 (topics).}}',
};
