// video.js: an explainer video. Fill in every {{...}}. Rules: references/videos.md. A finished one: _system/engine/video/example/video.js
// Work in this order: 1) the words  2) let the student or a second reading check the words  3) the pictures, one chapter at a time  4) video.py check  5) the voice
const VIDEO = {
 title: '@@TITLE@@', sub: '{{the course terms it explains}}', course: '@@COURSE@@', lang: 'en-GB', numbers: 'en-US',      // lang: the language of the voice, for example 'da-DK'
 credits: 'Made with AI from {{file, slides n to n}}. {{Which parts are invented.}} Voice: {{a computer voice}}.',
 chapters: [['hook', '{{The problem}}'], ['idea', '{{The idea}}'], ['method', '{{Step by step}}'], ['quiz', 'Your turn'], ['answer', '{{The answer}}'], ['exam', 'In the exam'], ['recap', 'Remember']],
 lines: [ // [name, chapter, spoken text]: at most 28 words, usually one sentence. Write numbers as you say them
  ['hook1', 'hook', '{{A person with a concrete problem. No definitions yet.}}'],
  ['hook2', 'hook', '{{The surprising question that the video answers.}}'],
  ['idea1', 'idea', '{{The same idea in an everyday situation.}}'],
  ['idea2', 'idea', '{{The idea in one sentence, and then the course term for it.}}'],
  ['method1', 'method', '{{Step one, with small round numbers.}}'],
  ['method2', 'method', '{{Step two. Only one thing changes per line.}}'],
  ['quiz1', 'quiz', '{{Say the numbers again and ask one question.}}'],
  ['answer1', 'answer', '{{The answer with its sum, and what it means.}}'],
  ['exam1', 'exam', '{{Which words in an exam question tell you to use this?}}'],
  ['recap1', 'recap', '{{The rule in one sentence, and back to the person from the start.}}'] ],
 quiz: { after: 'quiz1', q: '{{The question, with every number that it needs.}}', opts: [
  { t: '{{typical mistake}}', why: '{{what went wrong}}' }, { t: '{{right answer}}', ok: 1, why: '{{the full sum}}' }, { t: '{{other mistake}}', why: '{{what went wrong}}' }] },
};
const ME = { shirt: C.green, style: 'bun' }, OTHER = { shirt: C.blue, style: 'short' };      // the same people in the whole video
const SHOT = { // one picture per line, same name. Show only what is being said; at most 8 words in a picture
 hook1: () => two(C.sky, person(400, { ...ME, left: [-180, -250], right: [180, -250] }), pop(.3, 400, 350, paper('{{BILL}}', '{{700}}'), 1.8), 1),
 hook2: () => one(C.rose, person(260, { ...OTHER, mood: 'angry', talk: 1 }) + show(.3, bubble(500, 110, 560, ['{{short question?}}'])), 1),
 idea1: () => two(C.sand, pop(.1, 400, 380, tag('{{60}}'), 1.7), pop(.5, 400, 380, box('{{cost}}'), 1.7)),
 idea2: () => one(C.mint, sum(300, ['{{60}}', '{{price}}'], '−', ['{{35}}', '{{cost}}'], '=', ['{{25}}', '{{left}}']) + show(.6, rect(60, 500, 680, 130, C.ink) + text(400, 586, '{{course term}}', 62, C.white))),
 method1: () => one(C.sky, card(60, 120, 680, 420, '1. {{step}}', ['{{line}}', '{{line}}'])),
 method2: () => two(C.sky, card(60, 120, 680, 420, '1. {{step}}', ['{{line}}']), show(.2, card(60, 120, 680, 420, '2. {{step}}', ['{{line}}'], C.red))),
 quiz1: () => one(C.lilac, sum(330, ['{{a}}', '{{name}}'], '÷', ['{{b}}', '{{name}}'], '=', ['?', '{{unit}}'])),
 answer1: () => one(C.mint, sum(330, ['{{a}}', '{{name}}'], '÷', ['{{b}}', '{{name}}'], '=', ['{{c}}', '{{unit}}']) + pop(.8, 400, 620, tick, 1.3)),
 exam1: () => one(C.sand, card(60, 120, 680, 420, 'EXAM', ['{{key words}}', '{{key words}}'], C.ink)),
 recap1: () => two(C.mint, text(400, 330, ['{{the rule in}}', '{{five words}}'], 76), person(400, { ...ME, talk: 1, right: [190, -420] }), 1),
};
