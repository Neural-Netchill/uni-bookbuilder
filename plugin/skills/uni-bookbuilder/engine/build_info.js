// build_info.js <course data folder>: "<Course> Exam Info" (short facts file) from info.js -> info_raw.docx
const { L, load, infoBlocks, footer, save } = require('./common');
const { d, P, tr } = L; const path = require('path');
const { dir, cfg, info } = load();
const name = cfg.COURSE + ' Exam Info';
save(new d.Document({ creator: 'uni-bookbuilder', title: name, styles: L.styles(), numbering: L.numbering(), sections: [{ properties: { page: L.PAGE }, footers: { default: footer(name) }, children: [
  new d.Paragraph({ heading: d.HeadingLevel.TITLE, children: [new d.TextRun(cfg.COURSE)] }),
  P(tr('Exam and course info') + ' · ' + cfg.SEM + ' · ' + cfg.TERM + ' · ' + tr('updated') + ' ' + info.updated, { spacing: { after: 200 } }),
  ...infoBlocks(info)] }] }), path.join(dir, 'info_raw.docx'));
