// video.js: EXAMPLE video, everything in it is invented. Copy the structure, never the content. Rules: references/videos.md.
const VIDEO = {
 title: 'When does the soup truck earn money?', sub: 'Contribution margin and breakeven', course: 'Example Course', lang: 'en-GB', numbers: 'en-US',
 credits: 'Example made with AI. The story is invented. Voice: a computer voice.',
 chapters: [['hook', 'The full truck'], ['idea', 'One bowl'], ['quiz', 'Your turn'], ['recap', 'Remember']],
 lines: [ // [name, chapter, spoken text]. One sentence or two short ones; one picture each
  ['hook1', 'hook', 'Anna sells soup from a truck. The line is long all day.'],
  ['hook2', 'hook', 'But at the end of the month, Anna has lost money. How is that possible?'],
  ['idea1', 'idea', 'A guest pays sixty kroner for a bowl. The soup, the bread and the bowl cost thirty-five.'],
  ['idea2', 'idea', 'So each bowl leaves twenty-five kroner. In the course, this is called the contribution margin.'],
  ['idea3', 'idea', 'Anna also pays four thousand five hundred kroner a month for the truck. Rain or sun. That is a fixed cost.'],
  ['quiz1', 'quiz', 'Every bowl brings twenty-five kroner towards the four thousand five hundred. How many bowls must Anna sell before the truck is paid?'],
  ['recap1', 'recap', 'Four thousand five hundred, divided by twenty-five, is one hundred and eighty bowls. That is the breakeven point.'],
  ['recap2', 'recap', 'Anna sold one hundred and fifty. A long line is nice, but first you must pay for the truck.'] ],
 quiz: { after: 'quiz1', q: 'Fixed costs 4,500, contribution margin 25 per bowl. How many bowls pay for the truck?', opts: [
  { t: '75 bowls', why: 'That is 4,500 ÷ 60, the price. But 35 of the 60 kroner are gone before you can pay for the truck.' },
  { t: '180 bowls', ok: 1, why: '4,500 ÷ 25 = 180. Each bowl pays 25 kroner of the fixed costs.' },
  { t: '4,475 bowls', why: 'That is 4,500 − 25. Ask how many times 25 fits in 4,500: you must divide.' }] },
};
const ANNA = { shirt: C.green, hair: '#7a3b1d', style: 'bun' }, GUEST = { shirt: C.blue, style: 'cap' };
const bowl = (k = 1) => at(0, 0, `<path d="M-90 -20h180q-10 90 -90 90t-90 -90z" fill="${C.white}" ${LINE}/><path d="M-90 -20q90 -34 180 0" fill="${C.amber}" ${LINE}/>`, k);
const SHOT = { // one picture per line, same name. Times are parts of the line: .5 = when half of it is spoken
 hook1: () => two(C.sky, at(400, 420, shop('SOUP'), 1.7), person(150, GUEST, .8) + show(.4, person(400, { shirt: C.red, style: 'long' }, .8)) + show(.55, person(650, { shirt: C.amber, style: 'short' }, .8)), 1),
 hook2: () => two(C.rose, person(400, { ...ANNA, mood: 'sad', left: [-190, -250], right: [190, -250] }), pop(.35, 400, 330, paper('MONTH', '−750'), 1.9) + show(.7, text(400, 740, 'How?', 90, C.red)), 1),
 idea1: () => two(C.sand, text(400, 130, 'A guest pays', 60) + pop(.15, 400, 380, tag('60'), 1.7), show(.45, text(400, 130, 'One bowl costs', 60)) + pop(.5, 400, 380, bowl(1.6)) + show(.8, text(400, 640, '35', 150, C.red))),
 idea2: () => one(C.mint, sum(300, ['60', 'price'], '−', ['35', 'variable cost'], '=', ['25', 'left']) + show(.62, rect(60, 500, 680, 130, C.ink) + text(400, 586, 'contribution margin', 62, C.white))),
 idea3: () => two(C.sky, at(400, 420, shop('SOUP'), 1.6), show(.15, card(60, 180, 680, 330, 'Every month', ['truck and permit'], C.red)) + show(.4, text(400, 455, num(move(0, 4500, .4)), 110, C.red)) + show(.8, text(400, 640, 'fixed cost', 76)), 1),
 quiz1: () => two(C.lilac, many(10, () => at(0, 0, coin('25'), .9), 5, 140, 400, 260) + show(.3, text(400, 640, '25 per bowl', 64)), show(.4, bar(60, 320, 680, 150, C.red, 'To pay', '4,500')) + show(.6, bar(60, 590, move(2, 200, .6, 2), 110, C.green, 'Paid so far', '')) + show(.75, text(700, 672, '?', 110))),
 recap1: () => one(C.mint, sum(280, ['4,500', 'fixed costs'], '÷', ['25', 'per bowl'], '=', ['180', 'bowls']) + show(.72, rect(120, 490, 560, 130, C.ink) + text(400, 576, 'breakeven point', 62, C.white))),
 recap2: () => two(C.sand, bar(60, 230, 600, 130, C.ink, 'Breakeven', '180') + show(.15, bar(60, 480, move(2, 500, .15), 130, C.red, 'Anna sold', '150')), person(330, { ...ANNA, mood: 'oh', talk: 1, right: [180, -420] }, .78) + show(.5, bubble(430, 105, 620, 'First pay the truck', -1)), 1),
};
