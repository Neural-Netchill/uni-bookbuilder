// films.js: EXAMPLE film. data-s="from-to" shows a part during those steps ("2-" = from step 2 on; steps count from 0),
// data-m="step:x,y,sx,sy;..." moves and stretches it from that step on. viewBox 0 0 400 262, one new idea per step.
const FILMS = {
truck: {
  svg: `<svg viewBox="0 0 400 262" role="img" aria-label="Animation: the rent stays the same height while the cost of the bowls grows with every bowl">
  <path class="st" d="M20 222h360"/>
  <g data-s="0-0" transform="translate(0,12)"><path class="fb0 st" d="M120 120h120v72h-120zM240 146h36l18 22v24h-54z"/><circle class="fi" cx="152" cy="196" r="14"/><circle class="fi" cx="262" cy="196" r="14"/><path class="fr" d="M112 104h136v16h-136z"/><text class="b" x="180" y="162" text-anchor="middle">SOUP</text></g>
  <g data-s="1-"><rect class="fi" x="50" y="132" width="90" height="90"/><text class="b w" x="95" y="182" text-anchor="middle">4,500</text><text class="b" x="95" y="242" text-anchor="middle">Permit and rent</text></g>
  <g data-s="2-"><rect class="fr" x="250" y="208" width="90" height="14" data-m="0:0,0;3:0,0,1,3;4:0,0,1,9"/><text class="b" x="295" y="242" text-anchor="middle">Bread and soup</text></g>
  <g data-s="2-2"><text class="b r" x="295" y="60" text-anchor="middle">1 bowl: 35</text></g>
  <g data-s="3-3"><text class="b r" x="295" y="60" text-anchor="middle">3 bowls: 105</text></g>
  <g data-s="4-"><text class="b r" x="295" y="60" text-anchor="middle">9 bowls: 315</text></g>
  <g data-s="4-"><text class="b" x="95" y="60" text-anchor="middle">still 4,500</text></g>
  <g data-s="5-"><text class="b" x="95" y="34" text-anchor="middle">FIXED</text><text class="b r" x="295" y="34" text-anchor="middle">VARIABLE</text></g>
  <text class="s" x="200" y="258" text-anchor="middle" data-s="2-">The two columns are not drawn to the same scale</text>
  </svg>`,
  steps: ['This is your soup truck. It stands in the park every day, and you want to know what it costs.',
  'Before you sell anything, you pay for the permit and the rent. That is four thousand five hundred kroner every month.',
  'Then the first guest comes. One bowl of soup costs you thirty-five kroner for bread, soup, a paper bowl and a spoon.',
  'With three bowls, this cost is three times as high.',
  'With nine bowls, it is nine times as high. Look at the other column: the permit and the rent have not moved.',
  'The cost that stays the same is called a fixed cost. The cost that grows with every bowl is called a variable cost.']
},
};
