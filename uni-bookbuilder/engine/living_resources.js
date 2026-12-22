// lr_gen.js: builds the Living Resources part from all lecture modules (never edit per lecture).
const L = require('./blib');
const { d, C, P, B, H1, H2, H3, T, Box, Manual, gap, runs, tr } = L;
// The parts, in order. config.js LEAVE_OUT: ['lr_examples', ...] drops the optional ones.
const OPTIONAL = ['lr_cross', 'lr_practice', 'lr_examples', 'lr_mistakes'];
function parts(cfg) {
  const off = cfg.LEAVE_OUT || [];
  const bad = off.filter(x => !OPTIONAL.includes(x)); if (bad.length) throw new Error('LEAVE_OUT can only hold ' + OPTIONAL.join(', ') + '; not ' + bad.join(', '));
  return [['Cross-course connections', 'lr_cross'], ['Concept glossary', 'lr_glossary'], [cfg.FORMULARY_NAME, 'lr_formulary'], ['Edge cases and traps', 'lr_edge'], ['Exam practice exercises', 'lr_practice'], ['Exercise solutions', 'lr_solutions'], ['Real-world examples', 'lr_examples'], ['Personal mistakes', 'lr_mistakes']].filter(x => !off.includes(x[1]));
}
module.exports = function (mods, cfg) {
  const k = []; const on = id => parts(cfg).some(x => x[1] === id);
  const labels = {}; const all = [];
  for (const x of mods) for (const g of x.glossary || []) {
    if (all.some(a => a[0] === g[0])) throw new Error('duplicate glossary key ' + g[0]);
    if (g.length !== 5) throw new Error('glossary entry needs 5 items: ' + g[0]);
    all.push(g); labels[g[3]] = g[4];
  }
  k.push(H1(tr('Living Resources'), 'lr', true));
  k.push(P(tr('Grows after every lecture. Jump to:') + ' ' + parts(cfg).map(([a, b]) => '[' + tr(a) + '](#' + b + ')').join(' · ')));
  if (on('lr_cross')) {
  k.push(H2(tr('Cross-course connections'), 'lr_cross'));
  for (const x of mods) (x.cross || []).forEach(t => k.push(B(t)));
  }
  k.push(H2(tr('Concept glossary'), 'lr_glossary'));
  k.push(P(tr('Alphabetical. Each entry links back to where it is explained.')));
  for (const [key, term, def, backId] of all.slice().sort((a, b) => a[1].localeCompare(b[1]))) {
    k.push(new d.Paragraph({ keepLines: true, spacing: { after: 90, line: 270 }, children: [
      new d.Bookmark({ id: 'g_' + key, children: [new d.TextRun({ text: term, bold: true, color: C.h1 })] }),
      new d.TextRun({ text: ': ', color: C.text }), ...runs(def), new d.TextRun({ text: '  ' }),
      new d.InternalHyperlink({ anchor: backId, children: [new d.TextRun({ text: '← ' + labels[backId], color: C.link, underline: {}, size: 19 })] }),
    ] }));
  }
  k.push(H2(cfg.FORMULARY_NAME, 'lr_formulary'));
  k.push(P(tr('Quick reference for the formulas, models and lists of each lecture. Each entry links back to its explanation.')));
  for (const x of mods) if (x.formulary) k.push(...x.formulary());
  k.push(H2(tr('Edge cases and traps'), 'lr_edge'));
  for (const x of mods) (x.edge || []).forEach(t => k.push(B(t)));
  if (on('lr_practice')) {
  k.push(H2(tr('Exam practice exercises'), 'lr_practice'));
  k.push(P(cfg.PRACTICE_INTRO + ' ⟪AI⟫ [' + tr('Exercise solutions') + '](#lr_solutions)'));
  for (const x of mods) for (const p of x.practice || []) {
    k.push(H3(p.title, p.id));
    const t = Array.isArray(p.text) ? p.text : [p.text];
    t.forEach((s, i) => k.push(P(s, i === 0 ? { keepNext: t.length > 1 } : { keepNext: i < t.length - 1, indent: { left: 360 }, spacing: { after: 30 } })));
  }
  }
  k.push(H2(tr('Exercise solutions'), 'lr_solutions'));
  for (const x of mods.filter(m => m.solLinks)) { k.push(H3(tr('Class exercises') + ' (' + x.exClassName + ')', 'lr_sol_' + x.id)); k.push(P(x.solLinks)); }
  if (on('lr_practice')) {
  k.push(H3(tr('Practice solutions (AI-generated)'), 'lr_sol_practice'));
  const rows = mods.flatMap(x => (x.practice || []).map(p => ['[' + x.practiceLabel + '.' + p.n + '](#' + p.id + ')', p.sol]));
  if (rows.length) k.push(T(['#', tr('Solution')], rows, [1100, 8538], { free: true }));
  }
  if (on('lr_examples')) {
  k.push(H2(tr('Real-world examples'), 'lr_examples'));
  k.push(P(tr('Generic illustrations to anchor the concepts; no company data is claimed beyond what the course files say.') + ' ⟪AI⟫'));
  for (const x of mods) (x.examples || []).forEach(t => k.push(B(t)));
  }
  if (on('lr_mistakes')) {
  k.push(H2(tr('Personal mistakes'), 'lr_mistakes'));
  k.push(P(tr('Yours to fill. The AI leaves this empty.')));
  k.push(Manual(tr('Mistakes I made and how I fix them')));
  }
  k.push(gap());
  return k;
};
module.exports.parts = parts;
