// build_main.js <course data folder>: main book = cover, index, course info, lectures, extra sections, Living Resources -> main_raw.docx
const { L, load, modules, need, infoBlocks, link, header, footer, save } = require('./common');
const { d, C, P, H1, Box, tr } = L; const path = require('path'); const fs = require('fs');
const { dir, cfg, info } = load();
const books = cfg.BOOKS || 'both'; // 'both' | 'main' | 'slim'
const name = cfg.COURSE + ' ' + (cfg.MAIN_NAME || 'Main Book');
const mods = modules(dir, 'lec');
mods.forEach(m => need(m, ['n', 'id', 'title', 'index', 'body', 'practiceLabel'], 'lecture module'));
const extras = (cfg.EXTRAS || []).map(f => { if (!fs.existsSync(path.join(dir, f))) throw new Error('config.js lists a missing extra section: ' + f); return require(path.join(dir, f)); });
const last = mods.length ? Math.max(...mods.map(m => m.n)) : 0;
const covered = last === 0 ? tr('No lectures yet.') : tr('Lectures covered so far') + ': **' + (last === 1 ? '1' : '1–' + last) + '**.';
const cover = [
  new d.Paragraph({ spacing: { before: 2400 }, children: [] }),
  new d.Paragraph({ heading: d.HeadingLevel.TITLE, children: [new d.TextRun(cfg.COURSE)] }),
  new d.Paragraph({ spacing: { after: 300 }, children: [new d.TextRun({ text: (cfg.MAIN_NAME || tr('Main book')) + ' · ' + cfg.SEM + ' · ' + cfg.TERM, size: 40, bold: true, color: C.h2 })] }),
  P(covered + (cfg.COVER_NOTE ? ' ' + cfg.COVER_NOTE : '') + ' ' + tr('New lectures are added as the semester goes.'), { spacing: { after: 200 } }),
  Box('key', tr('How to use this book'), [{ bullets: [
    tr('Start at the [Index](#index). Every page has an "Index" link in the top right corner.'),
    tr('**Red** = titles, **blue** = normal text, **green** = links, **black** = formulas and calculations.'),
    tr('Green terms link to the [Glossary](#lr_glossary); each glossary entry links back to where it is explained.'),
    tr('Parts with this label are not from the course files:') + ' ⟪AI⟫',
    tr('Boxes with a dashed red border are for your own notes and stay empty.'),
    ...(books === 'both' ? [tr('Short on time? Use the slim book of this course.')] : []),
  ] }]),
  P(tr('Built from the course files. Last updated') + ' ' + cfg.UPDATED + '.', { spacing: { before: 200 } }),
];
const row = (label, id, lvl = 0) => new d.Paragraph({ keepLines: true, spacing: { before: lvl ? 0 : 30, after: 0, line: 222 }, indent: { left: lvl * 420 }, children: [link(label, id, { bold: !lvl, size: 19 })] });
const index = [H1(tr('Index'), 'index', true), row(tr('Course info'), 'info')];
info.sections.forEach(s => index.push(row(s.h, s.id, 1)));
for (const x of [...mods, ...extras]) { index.push(row(x.title, x.id)); x.index.forEach(([a, b]) => index.push(row(a, b, 1))); }
index.push(row(tr('Living Resources'), 'lr'));
require('./living_resources').parts(cfg).forEach(([a, b]) => index.push(row(tr(a), b, 1)));
const infoSec = [H1(tr('Course info'), 'info', true), P(tr('Same content as the file in the Exam folder. Updated') + ' ' + info.updated + '.'), ...infoBlocks(info)];
save(new d.Document({
  creator: 'uni-bookbuilder', title: name, styles: L.styles(), numbering: L.numbering(),
  sections: [
    { properties: { page: L.PAGE }, children: cover },
    { properties: { page: L.PAGE }, headers: { default: header(tr('Index'), 'index') }, footers: { default: footer(name) }, children: [...index, ...infoSec, ...mods.flatMap(x => x.body()), ...extras.flatMap(x => x.body()), ...require('./living_resources')(mods, cfg)] },
  ],
}), path.join(dir, 'main_raw.docx'));
