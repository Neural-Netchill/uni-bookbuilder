// build_slim.js <course data folder>: slim book = cover, contents, theme map, themes, formula/model sheet, connection map -> slim_raw.docx
const { L, load, modules, need, infoBlocks, link, header, footer, save } = require('./common');
const { d, C, P, H1, H2, T, Box, gap, Sub, tr } = L; const path = require('path'); const fs = require('fs');
const { dir, cfg, info } = load();
const alone = cfg.BOOKS === 'slim'; // no main book: no pointers to it, and the course info goes in here
const name = cfg.COURSE + ' ' + (cfg.SLIM_NAME || 'Slim Book');
const themes = modules(dir, 'theme');
if (!themes.length) throw new Error('no theme1.js ... found: write the themes first (references/slim-book.md)');
themes.forEach(t => need(t, ['id', 'n', 'title', 'sub', 'minute', 'body', 'mistakes', 'connections', ...(alone ? [] : ['main']), 'lastH2'], 'theme module'));
const mapFile = path.join(dir, 'slim_map.js');
if (!fs.existsSync(mapFile)) throw new Error('slim_map.js is missing');
const map = require(mapFile); // { themeRows, lectureRows, sheetTitle, sheet(), connections() }
need(map, ['themeRows', 'lectureRows', 'sheetTitle', 'sheet', 'connections'], 'slim_map.js');
const full = t => tr('Theme') + ' ' + t.n + ' · ' + t.title;
const cover = [
  new d.Paragraph({ spacing: { before: 2000 }, children: [] }),
  new d.Paragraph({ heading: d.HeadingLevel.TITLE, children: [new d.TextRun(cfg.COURSE)] }),
  new d.Paragraph({ spacing: { after: 300 }, children: [new d.TextRun({ text: (cfg.SLIM_NAME || tr('Slim book for quick study')) + ' · ' + cfg.SEM + ' · ' + cfg.TERM, size: 30, bold: true, color: C.h2 })] }),
  Box('key', tr('How to use this book'), [{ bullets: [
    (alone ? '' : tr('It is the short version of the main book.') + ' ') + tr('Every theme starts with **In one minute**, explains the key ideas in plain words, shows the course examples and ends with **typical mistakes** and **connections**.'),
    tr('Lectures are grouped by **theme**, not by date. The [theme map](#map) shows where each lecture went.'),
    tr('**Bold** words are the exact exam terms. **Green** text is a link.'),
    tr('Parts with this label are not from the course files:') + ' ⟪AI⟫ ' + tr('The ➜ notes, the typical mistakes and the connections are also AI-generated unless a source is named. Links to another course are marked ↔.'),
    ...(alone ? [] : [tr('For full detail, every theme ends with a pointer to the main book.')]),
  ] }]),
  P((alone ? tr('Built from the course files. Last updated') : tr('Built from the main book and the course files. Last updated')) + ' ' + cfg.UPDATED + '.', { spacing: { before: 200 } }),
];
const row = (label, id) => new d.Paragraph({ spacing: { before: 60, after: 30 }, children: [link(label, id)] });
const k = [H1(tr('Contents'), 'contents', true), ...(alone ? [row(tr('Course info'), 'info')] : []), row(tr('Theme map'), 'map'), ...themes.map(t => row(full(t), t.id)), row(map.sheetTitle, 'sheet'), row(tr('Connection map'), 'conn')];
if (alone) k.push(H1(tr('Course info'), 'info', true), P(tr('Same content as the file in the Exam folder. Updated') + ' ' + info.updated + '.'), ...infoBlocks(info));
k.push(H1(tr('Theme map'), 'map', true));
k.push(P(tr('Where every lecture went, and which exercises and old exams belong to each theme.'), { keepNext: true }));
k.push(T([tr('Theme'), tr('Lectures and readings'), tr('Exercises, cases, old exams')], themes.map(t => {
  const r = map.themeRows[t.id]; if (!r) throw new Error('slim_map.js themeRows misses ' + t.id);
  return ['[' + full(t) + '](#' + t.id + ')', r[0], r[1]];
}), [3638, 3000, 3000], { labelCol: true, free: true }), gap(80));
k.push(T([tr('Lecture'), tr('Date'), tr('Theme')], map.lectureRows, [5638, 1800, 2200], { labelCol: true, free: true }));
for (const t of themes) {
  k.push(H1(full(t), t.id, true), Sub(t.sub), Box('key', tr('In one minute'), [{ bullets: t.minute }]), gap(60), ...t.body());
  k.push(Box('key', t.n + '.' + (t.lastH2 + 1) + ' ' + tr('Typical mistakes'), [{ bullets: t.mistakes }]), gap(60));
  k.push(H2(t.n + '.' + (t.lastH2 + 2) + ' ' + tr('Connections')), T([tr('Material'), tr('Link')], t.connections, [3638, 6000], { labelCol: true, free: true }));
  if (!alone) k.push(P('**' + (cfg.MAIN_NAME || tr('Main book')) + ':** ' + t.main, { spacing: { before: 80 } }));
}
k.push(H1(map.sheetTitle, 'sheet', true), ...map.sheet(), H1(tr('Connection map'), 'conn', true), ...map.connections());
save(new d.Document({
  creator: 'uni-bookbuilder', title: name, styles: L.styles(), numbering: L.numbering(),
  sections: [
    { properties: { page: L.PAGE }, children: cover },
    { properties: { page: L.PAGE }, headers: { default: header(tr('Contents'), 'contents') }, footers: { default: footer(name) }, children: k },
  ],
}), path.join(dir, 'slim_raw.docx'));
