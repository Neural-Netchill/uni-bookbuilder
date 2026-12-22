"""notes.py: keeps what the student wrote in a book when a new version is saved. Standard library only.

Own-notes boxes are the tables with a dashed border. extract() reads them, merge() puts the text into a newly built book,
fingerprint() describes everything outside the boxes, so that folder.py can tell "only wrote notes" from "changed the book".
"""
import re, zipfile
import xml.etree.ElementTree as ET
from xml.sax.saxutils import escape
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
M = '{http://schemas.openxmlformats.org/officeDocument/2006/math}'
ART = {W + 'drawing', W + 'pict', W + 'object'}

def body(docx):
    with zipfile.ZipFile(docx) as z: return ET.fromstring(z.read('word/document.xml')).find(W + 'body')
def text(p):
    out = []
    for e in p.iter():
        if e.tag in (W + 't', M + 't'): out.append(e.text or '')
        elif e.tag in (W + 'tab', W + 'br'): out.append(' ')
    return ''.join(out)
def is_box(e): return e.tag == W + 'tbl' and any(b.get(W + 'val') == 'dashed' for t in e.iter(W + 'tcBorders') for b in t)
def boxes(b):
    """[(key, table)]: key = last heading anchor before the box + box title + counter"""
    out, anchor, seen = [], '', {}
    for e in b:
        if is_box(e):
            ps = list(e.iter(W + 'p')); k = (anchor, text(ps[0]).strip() if ps else ''); seen[k] = seen.get(k, 0) + 1
            out.append((k + (seen[k],), e))
        for m in e.iter(W + 'bookmarkStart'):
            n = m.get(W + 'name') or ''
            if not n.startswith('_'): anchor = n
    return out
def on(r, tag):
    pr = r.find(W + 'rPr'); x = None if pr is None else pr.find(W + tag)
    return x is not None and x.get(W + 'val') not in ('0', 'false', 'none')
def extract(docx):
    """{key: [[(text, bold, italic), ...] per paragraph]} for every box with something in it. Raises ValueError for pictures or tables in a box."""
    res = {}
    for k, t in boxes(body(docx)):
        if any(e.tag in ART for e in t.iter()) or len(list(t.iter(W + 'tbl'))) > 1: raise ValueError(f'the box "{k[1]}" ({k[0]}) holds a picture or table, which cannot be carried over automatically')
        ps = []
        for p in list(t.iter(W + 'p'))[1:]:
            runs = [(text(r), on(r, 'b'), on(r, 'i')) for r in p.iter(W + 'r')]
            if p.find(f'{W}pPr/{W}numPr') is not None and text(p).strip(): runs.insert(0, ('• ', False, False))
            ps.append([r for r in runs if r[0]])
        while ps and not ''.join(r[0] for r in ps[-1]).strip(): ps.pop()
        if ps: res[k] = ps
    return res
def fingerprint(docx):
    """Text and visible marks outside the boxes. Highlights, comments and tracked changes count as edits."""
    import hashlib
    h = hashlib.md5(); marks = [0, 0, 0, 0]
    for e in body(docx):
        if is_box(e): continue
        for p in e.iter(W + 'p'):
            t = re.sub(r'\s+', ' ', text(p)).strip()
            if t: h.update((t + '\n').encode('utf-8'))
        for x in e.iter():
            if x.tag in ART: marks[0] += 1
            elif x.tag in (W + 'highlight', W + 'commentRangeStart', W + 'ins', W + 'del'): marks[1] += 1
            elif x.tag == W + 'r':
                n = len(text(x).strip()); marks[2] += n * on(x, 'b'); marks[3] += n * on(x, 'u')
    return h.hexdigest() + '-' + '-'.join(map(str, marks))
def merge(new, notes, out):
    """Writes new + notes to out. Raises ValueError when a box with notes has no place in the new book."""
    want = dict(notes); order = [k for k, _ in boxes(body(new))]
    lost = [k for k in want if k not in order]
    if lost: raise ValueError('no place in the new book for the notes in: ' + '; '.join(f'{k[1]} ({k[0]})' for k in lost))
    with zipfile.ZipFile(new) as z:
        items = [(i, z.read(i.filename)) for i in z.infolist()]
    n = [-1]
    def fill(m):
        s = m.group(0)
        if 'w:val="dashed"' not in s: return s
        n[0] += 1; ps = want.get(order[n[0]])
        if not ps: return s
        def run(t, b, i): return f'<w:r><w:rPr>{"<w:b/>" if b else ""}{"<w:i/>" if i else ""}</w:rPr><w:t xml:space="preserve">{escape(t)}</w:t></w:r>'
        x = ''.join('<w:p>' + ''.join(run(*r) for r in p) + '</w:p>' for p in ps) + '<w:p/>'
        first = re.search(r'<w:p[ >].*?</w:p>', s, re.S).end()          # the title stays
        return s[:first] + x + s[s.rindex('</w:tc>'):]
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for i, data in items:
            if i.filename == 'word/document.xml': data = re.sub(r'<w:tbl>.*?</w:tbl>', fill, data.decode('utf-8'), flags=re.S).encode('utf-8')
            z.writestr(i, data)
    if extract(out) != notes: raise ValueError('the notes did not arrive complete in the new book')
