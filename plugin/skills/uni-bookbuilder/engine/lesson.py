#!/usr/bin/env python3
"""lesson.py: interactive exam lessons. Python standard library + Node.js. How to write one: references/lessons.md in the skill.

  new     DATA NUMBER "Title"   start DATA/lesson-NUMBER/ (DATA = _system/books/<semester> - <course>)
  check   LESSON_DIR            recompute every sum, look for gaps, pack, then click through it in a browser if there is one
  pack    LESSON_DIR            one HTML file in DATA/out/ that opens anywhere, also without internet
  strings LESSON_DIR            interface texts that still need a translation, for SET.ui

A lesson = lesson.js (texts, questions, answers), films.js (animations), widgets.js (moving charts) and pictures in img/.
engine/lesson/example/ shows every kind of page.
"""
import base64, json, mimetypes, re, shutil, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent; ENG = HERE / 'lesson'
sys.path.insert(0, str(HERE)); from book import node_env
def die(m): sys.exit('STOPPED: ' + m)
def node(*a): return subprocess.run(['node', *map(str, a)], capture_output=True, text=True, encoding='utf-8', errors='replace', env=node_env())
def lesson_dir(d):
    d = Path(d).resolve()
    if not (d / 'lesson.js').is_file(): die(f'no lesson.js in {d}')
    return d
def fields(d):
    r = node('-e', "const vm=require('vm'),fs=require('fs'),c=vm.createContext({});for(const f of process.argv.slice(1))vm.runInContext(fs.readFileSync(f,'utf8'),c);console.log(vm.runInContext('JSON.stringify({title:LESSON.title,course:LESSON.course,lang:SET.lang})',c))", ENG / 'helpers.js', d / 'lesson.js')
    if r.returncode: die('lesson.js does not load\n' + r.stderr[-800:])
    return json.loads(r.stdout)

SKELETON = '''// lesson.js. Format: references/lessons.md; every kind of page: _system/engine/lesson/example/lesson.js
const LESSON = {
 id: '%(id)s',      // storage key: never change it after the student has started
 course: '%(course)s', title: '%(title)s', exam: '{{exam form and date}}', part: 'Part %(n)s of {{number of parts}}',
 lead: '{{two sentences: what you can do after this lesson, and how much of the exam it is}}',
 stops: [
  {n:'{{name}}',min:20,core:1,d:'{{short description}}',take:'{{the one sentence to remember}}'}],
 screens: [
 {id:'l%(n)s-sheet',stop:0,k:'sheet',h:'What to take with you',html:`<p>This list was made from your mistakes in this lesson.</p>`,next:``}
 ],
 videos: {}
};
'''
def new(data, n, title):
    data = Path(data).resolve()
    if not (data / 'config.js').is_file(): die(f'no config.js in {data}; run folder.py add-course first')
    if not re.fullmatch(r'\d{1,2}', n): die('NUMBER must be 1, 2, 3 ...')
    r = node('-p', f'require({json.dumps((data / "config.js").as_posix())}).COURSE'); course = r.stdout.strip() or die('config.js has no COURSE')
    d = data / f'lesson-{int(n)}'
    if d.exists(): die(f'{d.name} already exists')
    (d / 'img').mkdir(parents=True); q = lambda s: s.replace('\\', '\\\\').replace("'", "\\'")
    slug = re.sub(r'[^a-z0-9]+', '-', data.name.lower()).strip('-')
    (d / 'lesson.js').write_text(SKELETON % dict(id=f'{slug}-{int(n)}', course=q(course), title=q(title), n=int(n)), encoding='utf-8')
    (d / 'films.js').write_text('// films.js: see _system/engine/lesson/example/films.js\nconst FILMS = {\n};\n', encoding='utf-8')
    (d / 'widgets.js').write_text('// widgets.js: WIDGETS.name = (el, S, save, data, screen) => {...}; see _system/engine/lesson/example/widgets.js\n', encoding='utf-8')
    print('created', d, '\nstorage key', f'{slug}-{int(n)}')

def pack(d, quiet=False):
    d = lesson_dir(d); f = fields(d); html = (ENG / 'index.html').read_text(encoding='utf-8')
    uri = lambda p: f'data:{mimetypes.guess_type(p.name)[0] or "font/woff2"};base64,' + base64.b64encode(p.read_bytes()).decode()
    def js(name):
        t = (ENG if name in ('helpers.js', 'engine.js') else d) / name
        t = t.read_text(encoding='utf-8')
        def img(m):
            p = d / 'img' / m[1]
            if not p.is_file(): die(f'picture not found: img/{m[1]}')
            return uri(p)
        if name in ('lesson.js', 'films.js', 'widgets.js'): t = re.sub(r'(?<![\w/.-])img/([\w.\- ]+\.(?:png|jpe?g|svg|gif|webp))', img, t)
        return re.sub(r'</(script)', r'<\\/\1', t, flags=re.I)
    css = (ENG / 'style.css').read_text(encoding='utf-8').replace('url(archivo.woff2)', f'url({uri(ENG / "archivo.woff2")})')
    title = f"{f['title']} · {f['course']}".replace('&', '&amp;').replace('<', '&lt;')
    html = html.replace('{{TITLE}}', title).replace('<html lang="en">', f'<html lang="{f["lang"]}">').replace('<link rel="stylesheet" href="style.css">', f'<link rel="icon" href="data:,">\n<style>\n{css}</style>')
    html = re.sub(r'<script src="([\w.]+)"></script>', lambda m: f'<script>\n{js(m[1])}\n</script>', html)
    n = re.fullmatch(r'lesson-(\d+)', d.name); out = d.parent / 'out'; out.mkdir(exist_ok=True)
    clean = lambda s: re.sub(r'[<>:"/\\|?*]', '_', s).strip().rstrip('.')
    dst = out / f"{clean(f['course'])} Lesson {n[1] if n else ''} - {clean(f['title'])}.html".replace('  ', ' ')
    dst.write_text(html, encoding='utf-8')
    if not quiet: print(f'ready: {dst} ({dst.stat().st_size // 1024} KB)')
    return dst

def check(d):
    d = lesson_dir(d); r = node(ENG / 'validate.js', d); print(r.stdout.strip() or r.stderr[-1500:])
    if r.returncode: sys.exit(1)
    dst = pack(d); pics = d.parent / 'out' / f'{d.name}-pages'; shutil.rmtree(pics, ignore_errors=True); pics.mkdir(exist_ok=True)
    runs = [subprocess.Popen(['node', str(ENG / 'walk.js'), m, str(dst), str(pics)], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding='utf-8', env=node_env()) for m in 'ab']
    codes = []
    for p in runs: o = p.communicate()[0]; codes.append(p.returncode); (len(codes) == 1 or p.returncode != 3) and print(o.strip())
    if 3 in codes: shutil.rmtree(pics, ignore_errors=True)   # some AI apps may not delete files: never stop on that
    else: print('pictures of every page:', pics)
    if any(c not in (0, 3) for c in codes): sys.exit(1)

def main():
    for s in (sys.stdout, sys.stderr):
        if hasattr(s, 'reconfigure'): s.reconfigure(encoding='utf-8')
    a = sys.argv[1:]
    if not shutil.which('node'): die('Node.js is missing (nodejs.org)')
    if len(a) == 4 and a[0] == 'new': new(*a[1:])
    elif len(a) == 2 and a[0] == 'check': check(a[1])
    elif len(a) == 2 and a[0] == 'pack': pack(a[1])
    elif len(a) == 2 and a[0] == 'strings': print(node(ENG / 'validate.js', lesson_dir(a[1]), 'strings').stdout.strip())
    else: print(__doc__); sys.exit(0 if a in ([], ['--help'], ['-h']) else 1)
if __name__ == '__main__': main()
