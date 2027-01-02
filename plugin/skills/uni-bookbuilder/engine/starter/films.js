// films.js: one idea in 4 to 8 spoken steps. Fields: references/lessons.md. Finished ones: _system/engine/lesson/example/films.js
// data-s="1-" = visible from step 1 on (steps count from 0), "1-3" = during steps 1 to 3. data-m="0:0,0;2:120,0" = moves to (120, 0) at step 2.
// Text at least 14, nothing closer than 8 to the edge of the 400 x 262 picture. Let things really move from cause to effect.
const FILMS = {
 idea: { svg: `<svg viewBox="0 0 400 262" role="img" aria-label="{{what the film shows}}">
  <text class="b" x="200" y="30" text-anchor="middle">{{title of the picture}}</text>
  <g data-m="0:0,0;2:120,0"><rect class="fr" x="40" y="90" width="80" height="60" rx="8"/><text class="w" x="80" y="126" text-anchor="middle">{{thing}}</text></g>
  <g data-s="1-"><rect class="fm" x="40" y="180" width="320" height="10"/><text class="s" x="200" y="215" text-anchor="middle">{{second thing}}</text></g>
  <g data-s="3-"><text class="r" x="200" y="246" text-anchor="middle">{{the rule in five words}}</text></g></svg>`,
  steps: ['{{A full spoken sentence: what you see.}}', '{{What happens next?}}', '{{The change, and why.}}', '{{The rule, with the course term, and where the exam asks it.}}'] },
};
