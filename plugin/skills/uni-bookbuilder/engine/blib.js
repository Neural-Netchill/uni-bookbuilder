// blib.js: the ONLY place where colours, fonts, spacing and Word objects are defined.
// Lecture modules use these helpers and never write raw colours or raw docx objects for text.
// Needs only Node 18+: the docx library is included (vendor/docx.cjs).
const d = require('./vendor/docx.cjs');
const fs = require('fs');
const path = require('path');

// Optional overrides chosen by the student: _system/look.json (see references/build.md).
// {"font":"Calibri","colors":{"title":"7A0C0C"},"labels":{"Index":"Indice"}}
const lookFile = path.join(__dirname, '..', 'look.json');
const LOOK = fs.existsSync(lookFile) ? JSON.parse(fs.readFileSync(lookFile, 'utf8')) : {};
const FONT = LOOK.font || 'Calibri';
const SIZE = Math.round((LOOK.size || 11) * 2);      // text size in points, 9 to 16
if (!(SIZE >= 18 && SIZE <= 32)) throw new Error('look.json: size must be 9 to 16');
const LANG = LOOK.lang || 'en-GB';                   // spelling language in Word, for example 'da-DK'
// tr('Index') returns the student's wording for a fixed label, or the English text.
const tr = s => (LOOK.labels && LOOK.labels[s]) || s;

// Colours (hex, no #). Dark readable shades on a white page.
const C = {
  title: '7A0C0C',   // Title + Heading 1 (darkest red)
  h1: '8F1414',      // Heading 2, table header text, glossary terms
  h2: 'B3261E',      // Heading 3, box titles, bullets
  text: '1F3A6E',    // normal text (dark blue)
  link: '1E6B2E',    // every link (dark green, underlined)
  black: '000000',   // formulas and calculations
  label: 'F1F4FA',   // definition box / label column fill
  border: 'BFC9DB',  // table borders
  hdr: 'F9E4E4',     // table header fill
  formula: 'F3F3F3', // formula box fill
  key: 'FFF8E1',     // "key" box fill (flags, takeaways, notes)
  keyline: 'E0B84A', // border of a key box
  aitext: '7A5B00',  // text of the AI-generated label
  ai: 'FFF3C4',      // AI-generated label fill
  rule: 'E8F3EA',    // green rule banner fill (slim books)
  ex: 'F6F7F9',      // example card fill (slim books)
};
for (const [k, v] of Object.entries(LOOK.colors || {})) {
  if (!(k in C)) throw new Error('look.json: unknown colour name ' + k + ' (use one of ' + Object.keys(C).join(', ') + ')');
  if (!/^[0-9A-Fa-f]{6}$/.test(v)) throw new Error('look.json: colour ' + k + ' must be 6 hex digits');
  C[k] = v;
}
const W = 9638; // usable text width in DXA on A4 with 2 cm margins (11906 - 2*1134)

// ---------- inline markup ----------
// [text](#anchor) internal link | [text](https://...) external link | **bold** | ⟦x⟧ black formula text | ⟪AI⟫ AI-generated label
function runs(s, base = {}) {
  const out = [];
  const re = /(\[([^\]]+)\]\(([^)]+)\))|(\*\*([^*]+)\*\*)|(⟦([^⟧]+)⟧)|(⟪AI⟫)/g;
  let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(new d.TextRun({ text: s.slice(last, m.index), color: C.text, ...base }));
    if (m[1]) {
      const kids = [new d.TextRun({ text: m[2], color: C.link, underline: {}, ...base })];
      if (m[3].startsWith('#')) out.push(new d.InternalHyperlink({ anchor: m[3].slice(1), children: kids }));
      else out.push(new d.ExternalHyperlink({ link: m[3], children: kids }));
    } else if (m[4]) out.push(new d.TextRun({ text: m[5], bold: true, color: C.text, ...base }));
    else if (m[6]) out.push(new d.TextRun({ text: m[7], color: C.black, font: 'Cambria Math', ...base }));
    else if (m[8]) out.push(new d.TextRun({ text: ' ' + tr('AI-generated') + ' ', italics: true, bold: true, color: C.aitext, shading: { type: d.ShadingType.CLEAR, fill: C.ai, color: 'auto' }, size: 18 }));
    last = re.lastIndex;
  }
  if (last < s.length) out.push(new d.TextRun({ text: s.slice(last), color: C.text, ...base }));
  return out;
}

// ---------- paragraphs and headings ----------
const P = (s, o = {}) => new d.Paragraph({ children: runs(s), keepLines: true, spacing: { after: 100, line: 276 }, ...o });
const B = (s, keepNext) => new d.Paragraph({ children: runs(s), numbering: { reference: 'bul', level: 0 }, keepLines: true, keepNext: !!keepNext, spacing: { after: 60, line: 276 } });
let listCount = 0;
const newList = () => { listCount += 1; if (listCount > 200) throw new Error('more than 200 numbered lists'); return 'num' + listCount; };
const N = (s, ref, keepNext) => new d.Paragraph({ children: runs(s), numbering: { reference: ref, level: 0 }, keepLines: true, keepNext: !!keepNext, spacing: { after: 60, line: 276 } });
const bm = (id, kids) => (id ? [new d.Bookmark({ id, children: kids })] : kids);
const H1 = (s, id, pageBreak) => new d.Paragraph({ heading: d.HeadingLevel.HEADING_1, pageBreakBefore: !!pageBreak, keepNext: true, keepLines: true, children: bm(id, [new d.TextRun(s)]) });
const H2 = (s, id) => new d.Paragraph({ heading: d.HeadingLevel.HEADING_2, keepNext: true, keepLines: true, children: bm(id, [new d.TextRun(s)]) });
const H3 = (s, id) => new d.Paragraph({ heading: d.HeadingLevel.HEADING_3, keepNext: true, keepLines: true, children: bm(id, [new d.TextRun(s)]) });
const gap = (n = 80) => new d.Paragraph({ spacing: { after: n }, children: [] });
const back = (id, label) => P('← ' + tr('Explained in') + ' [' + label + '](#' + id + ')', { spacing: { before: 60, after: 100 } });

// ---------- tables ----------
const bd = { style: d.BorderStyle.SINGLE, size: 4, color: C.border };
const borders = { top: bd, bottom: bd, left: bd, right: bd };
const none = { style: d.BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none };
const mg = { top: 60, bottom: 60, left: 100, right: 100 };
function cellParas(v, o = {}) {
  const arr = Array.isArray(v) ? v : [v];
  return arr.map(x => new d.Paragraph({ keepLines: true, keepNext: !!o.keepNext, alignment: o.align, spacing: { after: 20 }, children: runs(String(x), o.run || {}) }));
}
// T(header | null, rows, widths, opts). widths in DXA, sum = W (9638).
// opts.labelCol: first column shaded and bold. opts.right: [column indexes] right-aligned (numbers).
// opts.free: rows may move to the next page separately (use for long tables > half a page).
function T(header, rows, widths, opts = {}) {
  const sum = widths.reduce((a, b) => a + b, 0);
  if (sum > W) throw new Error('table wider than page: ' + sum);
  const all = header ? [header, ...rows] : rows;
  all.forEach(r => { if (r.length !== widths.length) throw new Error('row has ' + r.length + ' cells, widths has ' + widths.length + ': ' + JSON.stringify(r).slice(0, 80)); });
  const trs = all.map((r, ri) => {
    const isH = header && ri === 0;
    return new d.TableRow({ cantSplit: true, tableHeader: !!isH, children: r.map((v, ci) => new d.TableCell({
      width: { size: widths[ci], type: d.WidthType.DXA }, borders, margins: mg,
      shading: isH ? { type: d.ShadingType.CLEAR, fill: C.hdr, color: 'auto' } : (ci === 0 && opts.labelCol ? { type: d.ShadingType.CLEAR, fill: C.label, color: 'auto' } : undefined),
      children: cellParas(v, { keepNext: ri < all.length - 1 && !opts.free, align: (opts.right && opts.right.includes(ci) && !isH) ? d.AlignmentType.RIGHT : undefined, run: isH ? { bold: true, color: C.h1 } : (ci === 0 && opts.labelCol ? { bold: true } : {}) }),
    })) });
  });
  return new d.Table({ width: { size: sum, type: d.WidthType.DXA }, columnWidths: widths, rows: trs });
}

// ---------- boxes ----------
// Box(kind, title, lines). kind: 'def' (definitions, frameworks) | 'formula' | 'key' (flags, takeaways, AI notes) | 'manual' (empty, the student's own).
// lines: strings (inline markup) | {eq: parts} | {calc: 'text'} | {bullets: ['...', ...]}
function Box(kind, title, lines) {
  const fill = { def: C.label, formula: C.formula, key: C.key, manual: 'FFFFFF' }[kind];
  if (!fill) throw new Error('unknown box kind ' + kind);
  const line = kind === 'manual' ? { style: d.BorderStyle.DASHED, size: 6, color: C.h2 } : { style: d.BorderStyle.SINGLE, size: 6, color: kind === 'key' ? C.keyline : C.border };
  const bs = { top: line, bottom: line, left: line, right: line };
  const kids = [];
  if (title) kids.push(new d.Paragraph({ keepNext: true, keepLines: true, spacing: { after: 60 }, children: [new d.TextRun({ text: title, bold: true, color: C.h2 })] }));
  lines.forEach((l, i) => kids.push(...boxLine(l, i < lines.length - 1)));
  return new d.Table({ width: { size: W, type: d.WidthType.DXA }, columnWidths: [W], rows: [new d.TableRow({ cantSplit: true, children: [new d.TableCell({ width: { size: W, type: d.WidthType.DXA }, borders: bs, margins: { top: 100, bottom: 100, left: 160, right: 160 }, shading: { type: d.ShadingType.CLEAR, fill, color: 'auto' }, children: kids })] })] });
}
function boxLine(l, keepNext) {
  if (typeof l === 'string') return [new d.Paragraph({ keepLines: true, keepNext, spacing: { after: 50, line: 270 }, children: runs(l) })];
  if (l.eq) return [eqPara(l.eq, keepNext)];
  if (l.calc) return [calcPara(l.calc, keepNext)];
  if (l.bullets) return l.bullets.map(x => new d.Paragraph({ children: runs(x), numbering: { reference: 'bul', level: 0 }, keepLines: true, keepNext: true, spacing: { after: 40, line: 270 } }));
  throw new Error('bad box line ' + JSON.stringify(l).slice(0, 60));
}
// Empty boxes for the student. Never put text in them.
const Manual = (title) => Box('manual', title, ['', '', '']);

// ---------- calculations and equations ----------
// calcPara: one black worked-calculation line (plain text, no ** markup).
function calcPara(s, keepNext) { return new d.Paragraph({ keepLines: true, keepNext: !!keepNext, spacing: { after: 40 }, indent: { left: 200 }, children: [new d.TextRun({ text: s, color: C.black, font: 'Cambria Math', size: SIZE })] }); }
const calc = (...lines) => lines.map((x, i) => calcPara(x, i < lines.length - 1));
// Equation parts: 'text' | {frac:[[num parts],[den parts]]} | {br:[parts]} (round brackets) | {sq:[parts]} | {sub:[base, sub]} | {sup:[base, sup]}
const fr = (n, den) => ({ frac: [Array.isArray(n) ? n : [n], Array.isArray(den) ? den : [den]] });
function mathKids(parts) {
  return parts.map(p => {
    if (typeof p === 'string') return new d.MathRun(p);
    if (p.frac) return new d.MathFraction({ numerator: mathKids(p.frac[0]), denominator: mathKids(p.frac[1]) });
    if (p.br) return new d.MathRoundBrackets({ children: mathKids(p.br) });
    if (p.sq) return new d.MathSquareBrackets({ children: mathKids(p.sq) });
    if (p.sub) return new d.MathSubScript({ children: mathKids([p.sub[0]]), subScript: mathKids([p.sub[1]]) });
    if (p.sup) return new d.MathSuperScript({ children: mathKids([p.sup[0]]), superScript: mathKids([p.sup[1]]) });
    throw new Error('bad math part ' + JSON.stringify(p));
  });
}
function eqPara(parts, keepNext) { return new d.Paragraph({ alignment: d.AlignmentType.CENTER, keepLines: true, keepNext: !!keepNext, spacing: { before: 60, after: 80 }, children: [new d.Math({ children: mathKids(parts) })] }); }

// ---------- images ----------
// Img(pngFile, caption, altText, maxWidthPx). Caption must name the source file and slide/page.
function pngSize(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not a PNG');
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}
function Img(file, caption, alt, maxW = 560) {
  const buf = fs.readFileSync(file); const { w, h } = pngSize(buf);
  const width = Math.min(maxW, 620, w); const height = Math.round(h * width / w);
  return [
    new d.Paragraph({ alignment: d.AlignmentType.CENTER, keepNext: true, keepLines: true, spacing: { before: 80, after: 40 }, children: [new d.ImageRun({ type: 'png', data: buf, transformation: { width, height }, altText: { title: alt, description: alt, name: alt } })] }),
    new d.Paragraph({ alignment: d.AlignmentType.CENTER, keepLines: true, spacing: { after: 140 }, children: runs(caption, { italics: true, size: 18 }) }),
  ];
}

// ---------- T-accounts (accounting courses) ----------
// TAccounts([{name:'WIP', left:[['Beg.', '2,000'], ...], right:[['To FG', '9,000']], bal:'End. 1,500'}], colWidthDXA)
function TAccounts(accts, colW = 1500) {
  const widths = []; accts.forEach((a, i) => { if (i) widths.push(240); widths.push(colW, colW); });
  const maxRows = Math.max(...accts.map(a => Math.max(a.left.length, a.right.length)));
  const lineB = { style: d.BorderStyle.SINGLE, size: 8, color: C.h1 };
  const cellM = { top: 30, bottom: 30, left: 70, right: 70 };
  const txt = (t, bold) => [new d.Paragraph({ keepLines: true, keepNext: true, children: [new d.TextRun({ text: t || '', bold: !!bold, size: 19, color: C.black })] })];
  const sp = () => new d.TableCell({ width: { size: 240, type: d.WidthType.DXA }, borders: noBorders, children: [new d.Paragraph({ children: [] })] });
  const span = (a, b, text, bold) => new d.TableCell({ width: { size: colW * 2, type: d.WidthType.DXA }, columnSpan: 2, borders: { top: a, bottom: b, left: none, right: none }, margins: mg, children: [new d.Paragraph({ keepNext: true, keepLines: true, alignment: d.AlignmentType.CENTER, children: [new d.TextRun({ text, bold: true, size: bold ? 22 : 19, color: bold ? C.h1 : C.black })] })] });
  const rows = [];
  rows.push(new d.TableRow({ cantSplit: true, children: accts.flatMap((a, i) => (i ? [sp(), span(none, lineB, a.name, true)] : [span(none, lineB, a.name, true)])) }));
  for (let r = 0; r < maxRows; r++) {
    rows.push(new d.TableRow({ cantSplit: true, children: accts.flatMap((a, i) => {
      const l = a.left[r], rr = a.right[r];
      const lc = new d.TableCell({ width: { size: colW, type: d.WidthType.DXA }, borders: { top: none, bottom: none, left: none, right: lineB }, margins: cellM, children: txt(l ? l[0] + '  ' + l[1] : '') });
      const rc = new d.TableCell({ width: { size: colW, type: d.WidthType.DXA }, borders: noBorders, margins: cellM, children: txt(rr ? rr[0] + '  ' + rr[1] : '') });
      return i ? [sp(), lc, rc] : [lc, rc];
    }) }));
  }
  rows.push(new d.TableRow({ cantSplit: true, children: accts.flatMap((a, i) => (i ? [sp(), span(lineB, none, a.bal || '', false)] : [span(lineB, none, a.bal || '', false)])) }));
  return new d.Table({ width: { size: widths.reduce((x, y) => x + y, 0), type: d.WidthType.DXA }, columnWidths: widths, alignment: d.AlignmentType.CENTER, rows });
}

// ---------- exercise logic note (AI-generated, placed between a problem and its solution) ----------
// theory: [[label, anchor], ...] links to the chapter section, formulary and glossary entries.
function ExNote({ tests, logic, watch, theory }) {
  const lines = ['**' + tr('What it tests') + ':** ' + tests, '**' + tr('Logic') + ':** ' + logic + (watch ? '' : ' ⟪AI⟫')];
  if (watch) lines.push('**' + tr('Watch out') + ':** ' + watch + ' ⟪AI⟫');
  lines.push('**' + tr('Theory') + ':** ' + theory.map(([a, b]) => '[' + a + '](#' + b + ')').join(' · '));
  return Box('def', tr('Logic of this exercise (AI-generated note)'), lines);
}

// ---------- slim-book blocks (also used in exam aids) ----------
// Rule('one sentence to remember'): green banner.
function Rule(s) {
  const g = { style: d.BorderStyle.SINGLE, size: 8, color: C.link };
  return new d.Table({ width: { size: W, type: d.WidthType.DXA }, columnWidths: [W], rows: [new d.TableRow({ cantSplit: true, children: [new d.TableCell({ width: { size: W, type: d.WidthType.DXA }, borders: { top: g, bottom: g, left: g, right: g }, margins: { top: 80, bottom: 80, left: 160, right: 160 }, shading: { type: d.ShadingType.CLEAR, fill: C.rule, color: 'auto' }, children: [new d.Paragraph({ keepLines: true, spacing: { after: 0, line: 268 }, children: runs(s, { bold: true, color: C.link }) })] })] })] });
}
// Ex(title, [lines], point): example card with a red bar. lines: strings or {calc:'...'}; point = the closing "➜" sentence.
function Ex(title, lines, point) {
  const bar = { style: d.BorderStyle.SINGLE, size: 24, color: C.h2 };
  const kids = [new d.Paragraph({ keepNext: true, keepLines: true, spacing: { after: 50 }, children: runs(title, { bold: true, color: C.h2 }) })];
  lines.forEach((l, i) => {
    const kn = i < lines.length - 1 || !!point;
    if (typeof l === 'string') kids.push(new d.Paragraph({ keepNext: kn, keepLines: true, spacing: { after: 50, line: 268 }, children: runs(l) }));
    else if (l.calc) kids.push(new d.Paragraph({ keepNext: kn, keepLines: true, spacing: { after: 30, line: 264 }, children: [new d.TextRun({ text: l.calc, color: C.black, font: 'Cambria Math', size: 24 })] }));
    else throw new Error('bad Ex line ' + JSON.stringify(l).slice(0, 60));
  });
  if (point) kids.push(new d.Paragraph({ keepLines: true, spacing: { before: 40, after: 20, line: 264 }, children: runs('➜ ' + point, { bold: true }) }));
  return new d.Table({ width: { size: W, type: d.WidthType.DXA }, columnWidths: [W], rows: [new d.TableRow({ cantSplit: true, children: [new d.TableCell({ width: { size: W, type: d.WidthType.DXA }, borders: { top: none, bottom: none, right: none, left: bar }, margins: { top: 90, bottom: 90, left: 180, right: 140 }, shading: { type: d.ShadingType.CLEAR, fill: C.ex, color: 'auto' }, children: kids })] })] });
}
// Sub('Lecture 1 (3 Sep) · Reading: ...'): small italic source line under a theme title.
const Sub = s => new d.Paragraph({ keepNext: true, spacing: { after: 140 }, children: runs(s, { italics: true, size: 20 }) });

// ---------- document styles ----------
function styles() {
  return {
    default: { document: { run: { font: FONT, size: SIZE, color: C.text, language: { value: LANG } } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', next: 'Normal', run: { size: 64, bold: true, color: C.title, font: FONT }, paragraph: { spacing: { after: 80 }, outlineLevel: 0 } },
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 40, bold: true, color: C.title, font: FONT }, paragraph: { keepNext: true, keepLines: true, spacing: { before: 320, after: 140 }, outlineLevel: 0, border: { bottom: { style: d.BorderStyle.SINGLE, size: 10, color: C.h1, space: 2 } } } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 32, bold: true, color: C.h1, font: FONT }, paragraph: { keepNext: true, keepLines: true, spacing: { before: 260, after: 110 }, outlineLevel: 1, border: { bottom: { style: d.BorderStyle.SINGLE, size: 4, color: C.h2, space: 1 } } } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { size: 26, bold: true, color: C.h2, font: FONT }, paragraph: { keepNext: true, keepLines: true, spacing: { before: 190, after: 80 }, outlineLevel: 2 } },
    ],
  };
}
function numbering() {
  const lv = (fmt, txt) => ({ level: 0, format: fmt, text: txt, alignment: d.AlignmentType.LEFT, style: { run: { color: C.h2 }, paragraph: { indent: { left: 540, hanging: 270 } } } });
  const cfg = [{ reference: 'bul', levels: [lv(d.LevelFormat.BULLET, '•')] }];
  for (let i = 1; i <= 200; i++) cfg.push({ reference: 'num' + i, levels: [lv(d.LevelFormat.DECIMAL, '%1.')] });
  return { config: cfg };
}
const PAGE = { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } };

module.exports = { d, C, W, PAGE, runs, P, B, N, newList, H1, H2, H3, gap, back, T, Box, Manual, calcPara, calc, fr, eqPara, Img, TAccounts, ExNote, Rule, Ex, Sub, tr, FONT, LOOK, styles, numbering };
