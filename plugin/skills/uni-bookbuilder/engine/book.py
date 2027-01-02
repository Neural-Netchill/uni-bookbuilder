#!/usr/bin/env python3
"""book.py: builds and checks a book. Needs Node.js; LibreOffice and poppler for PDF and page pictures.

  doctor                                 what is installed, what is missing, what still works without it
  new DATA lec 3                         fill-in template: lec N, theme N, slim_map, aid, cheat, practice. Never overwrites
  build DATA all|main|slim|info|MODULE.js  build, post-process, check links; result in DATA/out/ (all = the books this course has + exam info)
  coverage DATA lec3 SLIDES.pdf          slides that lec3.js never mentions, with their first words
  pages DATA/out/file.pdf FIRST LAST     contact sheet of rendered pages -> DATA/out/pages.png
"""
import shutil, subprocess, sys, os, tempfile
from pathlib import Path
HERE = Path(__file__).resolve().parent
def die(m): sys.exit('STOPPED: ' + m)
def node_env():
    env = dict(os.environ)
    npm = shutil.which('npm')
    if npm:
        r = subprocess.run([npm, 'root', '-g'], capture_output=True, text=True)
        if r.returncode == 0: env['NODE_PATH'] = os.pathsep.join(x for x in [env.get('NODE_PATH'), r.stdout.strip()] if x)
    return env
def run(cmd, **k):
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, encoding='utf-8', errors='replace', **k)
    if r.stdout.strip(): print(r.stdout.strip())
    if r.returncode: die(f'{Path(str(cmd[1] if len(cmd) > 1 else cmd[0])).name} failed\n{r.stderr.strip()[-1500:]}')
    return r.stdout
def soffice():
    for c in ['soffice', 'libreoffice', '/Applications/LibreOffice.app/Contents/MacOS/soffice', r'C:\Program Files\LibreOffice\program\soffice.exe']:
        if shutil.which(c) or Path(c).exists(): return shutil.which(c) or c
def doctor():
    ok = True
    n = shutil.which('node'); has = n and subprocess.run([n, '-e', "require('./vendor/docx.cjs')"], capture_output=True, cwd=HERE).returncode == 0
    for name, good, need, fix in [
        ('Node.js', n, True, 'install from nodejs.org (version 18 or newer)'), ('Word builder', has, True, 'update Node.js to version 18 or newer; if that is not it, run folder.py init from the skill again'),
        ('LibreOffice', soffice(), False, 'without it: no PDF and no page check; Word can save the PDF instead'),
        ('poppler (pdftotext, pdftoppm)', shutil.which('pdftotext') and shutil.which('pdftoppm'), False, 'without it: read the PDFs with another tool')]:
        print(('OK      ' if good else 'MISSING ') + name + ('' if good else ' -> ' + fix)); ok &= bool(good) or not need
    pw = n and subprocess.run([n, '-e', "try{require('playwright')}catch{require('playwright-core')}"], capture_output=True, env=node_env(), cwd=HERE).returncode == 0
    print('OK      Playwright' if pw else 'MISSING Playwright -> npm install -g playwright (only to check exam lessons and videos automatically; without it, open them and look)')
    try: import PIL; print('OK      Pillow')
    except ImportError: print('MISSING Pillow -> pip install pillow (pictures and contact sheets)')
    try: import matplotlib; print('OK      matplotlib')
    except ImportError: print('MISSING matplotlib -> pip install matplotlib (only for drawing your own graphs)')
    print('Books can be built.' if ok else 'Books cannot be built yet.'); sys.exit(0 if ok else 1)
KINDS = {'lec': 1, 'theme': 1, 'slim_map': 0, 'aid': 0, 'cheat': 0, 'practice': 0}
def new(data, kind, n=''):
    data = Path(data).resolve()
    if not (data / 'config.js').exists(): die(f'no config.js in {data}; run folder.py add-course first')
    if kind not in KINDS: die('new what? ' + ', '.join(KINDS))
    if bool(KINDS[kind]) != (n.isdigit() and int(n) > 0): die(f'{kind} needs a number, for example: new DATA {kind} 1' if KINDS[kind] else f'{kind} takes no number')
    n = str(int(n)) if n else ''; f = data / f'{kind}{n}.js'
    if f.exists(): die(f'{f.name} already exists; edit it instead')
    f.write_text((HERE / 'starter' / f'{kind}.js').read_text(encoding='utf-8').replace('@@N@@', n), encoding='utf-8')
    print(f'created {f}\nFill in every {{{{...}}}}. Then: book.py build DATA', {'lec': 'main', 'theme': 'slim', 'slim_map': 'slim'}.get(kind, f.name))
def unfilled(data, what):
    import re
    files = [data / what] if what.endswith('.js') else [f for f in sorted(data.glob('*.js')) if re.fullmatch({'main': r'config|info|lec\d+', 'slim': r'config|info|theme\d+|slim_map', 'info': r'config|info'}[what], f.stem)]
    left = [(f.name, i, l.strip()) for f in files if f.exists() for i, l in enumerate(f.read_text(encoding='utf-8').splitlines(), 1) if '{{' in re.sub(r'(^|\s)//.*', '', l)]
    if left: die(f'{len(left)} lines still have an empty {{{{...}}}} field. Fill it in, or delete the block. First ones:\n' + '\n'.join(f'  {a} line {i}: {l[:110]}' for a, i, l in left[:12]))
def build(data, what):
    data = Path(data).resolve(); out = data / 'out'; out.mkdir(exist_ok=True); env = node_env()
    if not (data / 'config.js').exists(): die('no config.js in ' + str(data))
    if what.endswith('.js') or what in ('main', 'slim', 'info'): unfilled(data, what)
    course = run_quiet(['node', '-p', f'require({str(data / "config.js")!r}).COURSE'.replace("\\\\", "/")], env)
    if what.endswith('.js'):
        run(['node', HERE / 'build_extra.js', data, what], env=env); raw = 'extra_raw.docx'
        name = run_quiet(['node', '-p', f'require({str(data / what)!r}).name'.replace("\\\\", "/")], env)
    elif what in ('main', 'slim', 'info'):
        run(['node', HERE / f'build_{what}.js', data], env=env); raw = what + '_raw.docx'
        name = 'Exam Info' if what == 'info' else run_quiet(['node', '-p', f'require({str(data / "config.js")!r}).{what.upper()}_NAME || "{what.title()} Book"'.replace("\\\\", "/")], env)
    else: die('build what? main, slim, info or a module file')
    dst = out / f'{course} {name}.docx'
    run([sys.executable, HERE / 'post.py', data / raw, dst]); 
    try: (data / raw).unlink()
    except OSError: pass   # some AI apps may not delete files; the next build overwrites it
    r = subprocess.run([sys.executable, str(HERE / 'check.py'), str(dst)], capture_output=True, text=True, encoding='utf-8'); print(r.stdout.strip())
    if r.returncode: die('fix the links or markup listed above, then build again')
    s = soffice()
    if s: to_pdf(s, dst, out)
    print('ready:', dst)
def has_math(s):
    """LibreOffice without its Math part prints every equation as an empty space."""
    d = Path(s).resolve().parent
    return any(next(x.glob('*smlo*'), None) for x in (d, d.parent / 'Frameworks', d.parent / 'program') if x.is_dir())
def math_runs(e, v=''):
    """equation -> [(text, '' or subscript or superscript)], fractions as a / b"""
    M = '{http://schemas.openxmlformats.org/officeDocument/2006/math}'; t = e.tag.replace(M, '')
    def part(n, v=v): x = e.find(M + n); return [] if x is None else math_runs(x, v)
    def wrap(p): s = ''.join(x[0] for x in p).strip(); return p if not any(c in s for c in ' +−-×÷/=') or (s[:1] == '(' and s[-1:] == ')' and s.count('(') == 1) else [('(', v)] + p + [(')', v)]
    if t == 't': return [(e.text or '', v)]
    if t == 'f':
        num, den = part('num'), part('den'); words = lambda p: any(c in ''.join(x[0] for x in p) for c in '+−-×÷/=')
        return (wrap(num) if words(num) else num) + [(' / ', v)] + (wrap(den) if words(den) else den)
    if t == 'd':
        pr = e.find(f'{M}dPr/{M}begChr'); a = '(' if pr is None else pr.get(M + 'val', '('); return [(a, v)] + [x for c in e.findall(M + 'e') for x in math_runs(c, v)] + [({'[': ']', '{': '}', '|': '|'}.get(a, ')'), v)]
    if t in ('sSub', 'sSup', 'sSubSup'): return part('e') + part('sub', 'subscript') + part('sup', 'superscript')
    if t == 'rad': return [('√(', v)] + part('e') + [(')', v)]
    return [x for c in e for x in math_runs(c, v)]
def to_pdf(s, docx, out):
    import re, tempfile, zipfile
    import xml.etree.ElementTree as ET
    from xml.sax.saxutils import escape
    with zipfile.ZipFile(docx) as z: items = [(i, z.read(i.filename)) for i in z.infolist()]
    if has_math(s) or not any(b'<m:oMath>' in d for i, d in items if i.filename == 'word/document.xml'):
        return run([s, '--headless', '--convert-to', 'pdf', '--outdir', out, docx])
    def line(m):
        e = ET.fromstring(re.sub(r'<w:rPr>.*?</w:rPr>', '', m.group(0), flags=re.S).replace('<m:oMath>', '<m:oMath xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math">', 1))
        return ''.join('<w:r><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/><w:color w:val="000000"/>' + (f'<w:vertAlign w:val="{v}"/>' if v else '') + f'</w:rPr><w:t xml:space="preserve">{escape(t)}</w:t></w:r>' for t, v in math_runs(e))
    with tempfile.TemporaryDirectory() as tmp:
        copy = Path(tmp) / Path(docx).name
        with zipfile.ZipFile(copy, 'w', zipfile.ZIP_DEFLATED) as z:
            for i, d in items: z.writestr(i, re.sub(r'<m:oMath>.*?</m:oMath>', line, d.decode('utf-8'), flags=re.S).encode('utf-8') if i.filename == 'word/document.xml' else d)
        run([s, '--headless', '--convert-to', 'pdf', '--outdir', out, copy])
    print('PDF: equations are written on one line (this LibreOffice has no Math part); the Word file has the real ones')
def build_all(data):
    d = Path(data).resolve(); b = run_quiet(['node', '-p', f'require({str(d / "config.js")!r}).BOOKS || "both"'.replace("\\\\", "/")], node_env())
    if b not in ('both', 'main', 'slim'): die("config.js: BOOKS must be 'both', 'main' or 'slim'")
    for w in (['main', 'slim'] if b == 'both' else [b]) + ['info']: build(data, w)
def coverage(data, module, pdf):
    import re
    src = (Path(data) / (module if module.endswith('.js') else module + '.js')).read_text(encoding='utf-8')
    text = run_quiet(['pdftotext', '-layout', str(pdf), '-'], None).split('\f')
    if text and not text[-1].strip(): text.pop()
    said = set()
    for m in re.finditer(r'[Ss]lides?\s+(\d+(?:\s*(?:[–,&-]|and|to)\s*\d+)*)', src):
        for a, b in re.findall(r'(\d+)(?:\s*(?:[–-]|to)\s*(\d+))?', m[1]): said |= set(range(int(a), int(b or a) + 1))
    miss = [i for i in range(1, len(text) + 1) if i not in said]
    print(f'{len(text)} pages, {len(miss)} never mentioned in {module}')
    for i in miss: print(f'  {i}: ' + (' '.join(text[i - 1].split())[:90] or '(picture only: look at it)'))
    print('Read each one: covered without a number, not course content (title, break), or missing? Page number = slide number only if the deck has no extra cover page.')
def run_quiet(cmd, env):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', env=env)
    if r.returncode: die(r.stderr.strip()[-800:])
    return r.stdout.strip()
def pages(pdf, a, b):
    pdf = Path(pdf); tmp = Path(tempfile.mkdtemp())
    run(['pdftoppm', '-r', '60', '-f', a, '-l', b, '-png', pdf, tmp / 'p'])
    run([sys.executable, HERE / 'sheet.py', pdf.parent / 'pages.png', *sorted(tmp.glob('p-*.png'))]); shutil.rmtree(tmp, ignore_errors=True)
    print('look at', pdf.parent / 'pages.png')
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['doctor']: doctor()
    elif len(a) in (3, 4) and a[0] == 'new': new(*a[1:])
    elif len(a) == 3 and a[0] == 'build': build_all(a[1]) if a[2] == 'all' else build(a[1], a[2])
    elif len(a) == 4 and a[0] == 'coverage': coverage(*a[1:])
    elif len(a) == 4 and a[0] == 'pages': pages(*a[1:])
    else: sys.exit(__doc__)
