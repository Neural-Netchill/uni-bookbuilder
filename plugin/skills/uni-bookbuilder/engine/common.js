// common.js: shared by all builders. Loads a course's data folder (_system/books/<course>/).
const L = require('./blib'); const { d, C, P, B, H2, H3, T, gap, tr } = L;
const fs = require('fs'); const path = require('path');
function load() {
  const dir = path.resolve(process.argv[2] || '');
  if (!process.argv[2] || !fs.existsSync(path.join(dir, 'config.js'))) { console.error('usage: node <builder>.js <course data folder containing config.js>'); process.exit(2); }
  const cfg = require(path.join(dir, 'config.js'));
  for (const k of ['SEM', 'TERM', 'COURSE', 'UPDATED', 'FORMULARY_NAME', 'PRACTICE_INTRO']) if (cfg[k] === undefined) throw new Error('config.js misses ' + k);
  const info = require(path.join(dir, 'info.js'));
  return { dir, cfg, info };
}
// numbered modules: lec1.js, lec2.js ... or theme1.js, theme2.js ... in number order
function modules(dir, prefix) {
  return fs.readdirSync(dir).map(f => f.match(new RegExp('^' + prefix + '(\\d+)\\.js$'))).filter(Boolean)
    .map(m => +m[1]).sort((a, b) => a - b).map(n => require(path.join(dir, prefix + n + '.js')));
}
function need(m, keys, what) { for (const k of keys) if (m[k] === undefined) throw new Error(what + ' ' + (m.id || '?') + ' misses ' + k); }
function infoBlocks(info) {
  const k = [];
  for (const s of info.sections) {
    k.push(H2(s.h, s.id));
    for (const b of s.blocks) {
      if (b.h2) k.push(H3(b.h2));
      else if (b.kv) { k.push(T(null, b.kv, [2500, 7138], { labelCol: true })); k.push(gap(80)); }
      else if (b.ul) b.ul.forEach((x, i) => k.push(B(x, i < b.ul.length - 1)));
      else if (b.p) k.push(P(b.p));
      else throw new Error('info.js: unknown block ' + JSON.stringify(b).slice(0, 60));
    }
  }
  return k;
}
const link = (label, id, o = {}) => new d.InternalHyperlink({ anchor: id, children: [new d.TextRun({ text: label, color: C.link, underline: {}, ...o })] });
const header = (label, id) => new d.Header({ children: [new d.Paragraph({ alignment: d.AlignmentType.RIGHT, children: [link('↑ ' + label, id, { size: 18 })] })] });
const footer = text => new d.Footer({ children: [new d.Paragraph({ alignment: d.AlignmentType.CENTER, children: [new d.TextRun({ text: text + '  ·  ' + tr('page') + ' ', size: 18, color: C.text }), new d.TextRun({ children: [d.PageNumber.CURRENT], size: 18, color: C.text })] })] });
function save(doc, file) { return d.Packer.toBuffer(doc).then(b => { fs.writeFileSync(file, b); console.log('built', path.basename(file), b.length, 'bytes'); }); }
module.exports = { L, load, modules, need, infoBlocks, link, header, footer, save };
