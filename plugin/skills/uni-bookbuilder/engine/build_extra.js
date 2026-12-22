// build_extra.js <course data folder> <module.js>: exam aid, cheat sheet or practice exam -> extra_raw.docx
// Module: { name: 'Exam Aid', subtitle, margin (optional, DXA, default 1134), size (optional, half-points, default 22), body() }
const { L, load, need, footer, save } = require('./common');
const { d, C } = L; const path = require('path');
const { dir, cfg } = load();
const m = require(path.join(dir, process.argv[3] || '')); need(m, ['name', 'subtitle', 'body'], 'extra module');
const g = m.margin || 1134; const styles = L.styles(); if (m.size) styles.default.document.run.size = m.size;
save(new d.Document({ creator: 'uni-bookbuilder', title: cfg.COURSE + ' ' + m.name, styles, numbering: L.numbering(), sections: [{
  properties: { page: { size: L.PAGE.size, margin: { top: g, bottom: g, left: g, right: g } } }, footers: { default: footer(cfg.COURSE + ' ' + m.name) }, children: [
    new d.Paragraph({ heading: d.HeadingLevel.TITLE, children: [new d.TextRun({ text: cfg.COURSE + ' · ' + m.name, size: 40 })] }),
    new d.Paragraph({ spacing: { after: 160 }, children: [new d.TextRun({ text: m.subtitle, size: 24, bold: true, color: C.h2 })] }),
    ...m.body()] }] }), path.join(dir, 'extra_raw.docx'));
