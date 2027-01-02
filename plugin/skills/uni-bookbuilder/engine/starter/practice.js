// practice.js: practice exam with an answer key. Same form, time, points and rules as the real exam. Fill in every {{...}}; compute every number first.
// Never use the old exam that is saved for the mock. Multiple choice: mix the place of the right answer, and keep all options equally long.
const L = require('../../engine/blib'); const { P, H1, H2, T, Box, gap } = L;
// question with options: mcq(number, points, 'text', ['A text', 'B text', ...])
const mcq = (n, pts, q, o) => [P(`**${n}.** ${q} (${pts} points)`, { keepNext: true }), ...o.map((x, i) => P('ABCDE'[i] + '. ' + x, { keepNext: i < o.length - 1, indent: { left: 360 }, spacing: { after: 30 } })), gap(80)];
module.exports = {
  name: 'Practice Exam', subtitle: '{{Written, 3 hours}}, same form as the real exam. AI-generated questions.',
  body: () => [
    Box('key', 'Rules', ['Time: {{180 minutes}}. Aids: {{as in the exam info}}. {{1.8}} minutes per point. ⟪AI⟫', 'Work alone and on time, then use the answer key on the last pages.']), gap(60),
    H2('Question 1 · {{topic}} ({{20}} points, {{36}} minutes)', 'q1'),
    P('{{The case in time order: who, what the firm does, what must be decided.}}'),
    T(['{{Data}}', '{{Amount}}'], [['{{line}}', '{{number}}']], [6638, 3000], { right: [1] }), gap(60),
    P('**1.1** {{one clear question}} ({{8}} points)'), P('**1.2** {{explain or comment}} ({{12}} points)'),
    H2('Question 2 · Multiple choice ({{10}} points)', 'q2'),
    ...mcq(1, 2, '{{a complete small case and one question}}', ['{{option}}', '{{option}}', '{{option}}', '{{option}}']),
    H1('Answer key', 'key', true), P('← [Question 1](#q1) · [Question 2](#q2)'),
    T(['Question', 'Full answer', 'Points for'], [
      ['1.1', ['⟦{{step = ... = result}}⟧', '{{the result in a sentence}}'], '{{method 4, numbers 2, conclusion 2}}'],
      ['1.2', ['{{model answer}}'], '{{definition 4, reason 4, example 4}}'],
      ['2, no. 1', ['{{B}}. {{why it is right}}', '{{which option attracts most people, and why it is wrong}}'], '{{2}}'],
    ], [1400, 5838, 2400], { free: true }), gap(60),
    Box('key', 'What to do with your result', ['Under half the points in a question: read its source again ({{lecture or theme per question}}) and solve it once more in two days.']),
  ],
};
