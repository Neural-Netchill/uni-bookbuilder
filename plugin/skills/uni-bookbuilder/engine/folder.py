#!/usr/bin/env python3
"""folder.py: looks after the study folder. Standard library only, so it runs anywhere Python 3.8+ exists.

  init        ROOT                                       create the top level (guide files, General info, _system)
  add-course  ROOT "S1 Autumn 2026" "Course name"        create a course and its book data folder (subfolders appear with their first file)
  file        ROOT SRC "S1 Autumn 2026/Course/Lectures" --no 04a --date 2026-09-25 --source "itslearning, Resources"
  used        ROOT "path of a filed file" "Main Book, lecture 4"
  deliver     ROOT NEWFILE "S1 Autumn 2026/Course/Course Main Book.docx"
  retire      ROOT "path of the earlier version" --newer "name of the newer file"   move it to _system/archive/Earlier versions
  index       ROOT                                       rebuild INDEX.md and report anything unregistered or missing
  check       ROOT                                       same report plus: was a book edited by hand since delivery?

It never overwrites or deletes the student's files. The only file it replaces is a book it delivered itself, after a backup,
and it carries over what the student wrote in the own-notes boxes.
"""
import argparse, csv, datetime, hashlib, json, os, re, shutil, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent)); import notes as N

SUBS = ['Exam', 'Exam/Old exams', 'Exam/Lessons', 'Lectures', 'Exercises', 'Videos', 'Extra material']
TOP = {'CLAUDE.md', 'AGENTS.md', 'STATUS.md', 'INDEX.md'}
COLS = ['path', 'date', 'source', 'added', 'used_in', 'note']
MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split()
SKIP = {'desktop.ini', 'thumbs.db', '.ds_store'}

def die(msg): sys.exit('STOPPED: ' + msg)
def md5(p):
    h = hashlib.md5()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''): h.update(b)
    return h.hexdigest()
def today(): return datetime.date.today().isoformat()
def clean(s):
    """Only what file systems forbid is replaced; the original title stays recognisable."""
    s = re.sub(r'[<>:"/\\|?*\x00-\x1f]', '_', s).strip().rstrip('.')
    if not s: die('empty name')
    return s
def root_of(a):
    r = Path(a).expanduser().resolve()
    if not r.is_dir(): die(f'folder not found: {r}')
    return r
def inside(root, rel):
    p = (root / rel).resolve()
    if root != p and root not in p.parents: die(f'outside the study folder: {rel}')
    return p
def rel(root, p): return p.relative_to(root).as_posix()

def reg_path(root): return root / '_system' / 'register.csv'
def read_reg(root):
    p = reg_path(root)
    if not p.exists(): return {}
    with open(p, newline='', encoding='utf-8') as f: return {r['path']: r for r in csv.DictReader(f)}
def write_reg(root, reg):
    p = reg_path(root); tmp = p.with_suffix('.tmp')
    with open(tmp, 'w', newline='', encoding='utf-8') as f:
        w = csv.DictWriter(f, COLS); w.writeheader()
        for k in sorted(reg): w.writerow({c: reg[k].get(c, '') for c in COLS})
    os.replace(tmp, p)
def read_books(root):
    p = root / '_system' / 'delivered.json'
    return json.loads(p.read_text(encoding='utf-8')) if p.exists() else {}
def write_books(root, b): (root / '_system' / 'delivered.json').write_text(json.dumps(b, indent=1, ensure_ascii=False), encoding='utf-8')
def need_system(root):
    if not (root / '_system').is_dir(): die('no _system folder here; run init first')

def version(d): return (d / 'VERSION').read_text().strip() if (d / 'VERSION').exists() else 'unknown'

def cmd_init(a):
    root = Path(a.root).expanduser().resolve(); root.mkdir(parents=True, exist_ok=True)
    for d in ['General info', '_system/engine', '_system/books', '_system/backups', '_system/inbox']: (root / d).mkdir(parents=True, exist_ok=True)
    here = Path(__file__).resolve().parent
    if here != (root / '_system' / 'engine').resolve():
        for f in here.rglob('*'):
            if f.is_file() and '__pycache__' not in f.parts and 'node_modules' not in f.parts:
                to = root / '_system' / 'engine' / f.relative_to(here); to.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(f, to)
        print('engine version', version(root / '_system' / 'engine'))
    tpl = here.parent / 'assets' / 'templates'
    for n in ['CLAUDE.md', 'AGENTS.md', 'STATUS.md']:
        if (root / n).exists(): print('kept existing', n, '' if any(w in (root / n).read_text(encoding='utf-8', errors='replace') for w in ('uni-bookbuilder', '_system', '](CLAUDE.md)')) else "<- the student's own file, not the guide file: ask where it may go, then run init again")
        elif (tpl / n).exists(): shutil.copyfile(tpl / n, root / n); print('created', n, '(fill in every {{...}})')
    if not reg_path(root).exists(): write_reg(root, {})
    cmd_index(argparse.Namespace(root=str(root)))

def cmd_add_course(a):
    root = root_of(a.root); need_system(root)
    sem, course = clean(a.semester), clean(a.course)
    (root / sem / course).mkdir(parents=True, exist_ok=True)      # subfolders appear with their first file: no empty folders
    data = root / '_system' / 'books' / f'{sem} - {course}'
    (data / 'img').mkdir(parents=True, exist_ok=True); (data / 'notes').mkdir(exist_ok=True)
    ex = Path(__file__).resolve().parent / 'starter'
    m = re.fullmatch(r'(S\d+)\s+(.+)', sem); fill = {'{{SEM}}': m[1] if m else sem, '{{TERM}}': m[2] if m else '', '{{COURSE}}': course.replace("'", "\\'")}
    for n in ['config.js', 'info.js']:
        if (ex / n).exists() and not (data / n).exists():
            t = (ex / n).read_text(encoding='utf-8')
            for k, v in fill.items(): t = t.replace(k, v)
            (data / n).write_text(t, encoding='utf-8')
    print('course folder:', rel(root, root / sem / course)); print('book data:    ', rel(root, data))

def target_name(no, date, title):
    if not re.fullmatch(r'\d{2}[a-z]{0,2}', no): die('--no must look like 04, 04a or 00b')
    if no.startswith('00'):
        if date: die('00 files (whole course) carry no date in the name')
        return f'{no}_{title}'
    if not date: die('lecture files need --date YYYY-MM-DD (the day the lecture is actually held)')
    d = datetime.date.fromisoformat(date)
    return f'{no}_({d.day:02d} {MONTHS[d.month-1]}) {title}'

def make_sub(root, d):
    """Create a standard subfolder of an existing course; anything else must exist, so that a typing mistake makes no new folder."""
    p = rel(root, d).split('/')
    if len(p) > 2 and '/'.join(p[2:]) in SUBS and (root / p[0] / p[1]).is_dir(): d.mkdir(parents=True, exist_ok=True)

def cmd_file(a):
    root = root_of(a.root); need_system(root)
    src = Path(a.src).expanduser().resolve()
    if not src.is_file(): die(f'file not found: {src}')
    dest = inside(root, a.dest)
    make_sub(root, dest)
    if not dest.is_dir(): die(f'destination folder does not exist: {a.dest}')
    title = clean(a.title + src.suffix if a.title else src.name)
    out = dest / (title if a.keep_name else target_name(a.no or '', a.date, title))
    if out.exists():
        if md5(out) == md5(src): print('already filed, identical:', rel(root, out)); return
        die(f'a different file already has this name: {rel(root, out)}. Use the next letter or --title "... (updated DD Mon)"')
    same = [p for p in dest.iterdir() if p.is_file() and p.stat().st_size == src.stat().st_size and md5(p) == md5(src)]
    if same: print('already filed under another name:', rel(root, same[0])); return
    shutil.copyfile(src, out)
    if md5(out) != md5(src): die('the copy does not match the original; the original is untouched')
    reg = read_reg(root)
    reg[rel(root, out)] = dict(path=rel(root, out), date=a.date or '', source=a.source or '', added=today(), used_in='', note=a.note or '')
    write_reg(root, reg); print('filed:', src.name, '->', rel(root, out))
    if len(str(out)) > 240: print('WARNING: path is', len(str(out)), 'characters; Windows programs may refuse more than 259')
    if a.move:
        try: src.unlink(); print('original removed')
        except OSError as e: print('original could not be removed (', e.strerror, '), leave it or ask for permission')

def cmd_used(a):
    root = root_of(a.root); reg = read_reg(root); p = rel(root, inside(root, a.path))
    if p not in reg:
        if not (root / p).exists(): die(f'no such file: {p}')
        reg[p] = dict(path=p, added=today())
    old = [x for x in (reg[p].get('used_in') or '').split('; ') if x]
    if a.where not in old: old.append(a.where)
    reg[p]['used_in'] = '; '.join(old); write_reg(root, reg); print('noted:', p, '->', reg[p]['used_in'])

def cmd_retire(a):
    """One version of every file in the course folders; the earlier one is moved, never deleted."""
    root = root_of(a.root); need_system(root); src = inside(root, a.path); key = rel(root, src)
    if not src.is_file(): die(f'no such file: {key}')
    if key.startswith('_system/'): die('this file is already out of the way')
    if key in TOP: die(f'{key} is a guide file')
    base = root / '_system' / 'archive' / 'Earlier versions'; out = base / key; n = 2
    while out.exists(): out = base / Path(key).with_name(f'{Path(key).stem} ({n}){src.suffix}'); n += 1
    out.parent.mkdir(parents=True, exist_ok=True); h = md5(src)
    try: os.rename(src, out)
    except PermissionError: die('the file is open in another program (usually Word). Ask the student to close it, then try again')
    if md5(out) != h: die('the moved file does not match the original')
    reg, books = read_reg(root), read_books(root); reg.pop(key, None); books.pop(key, None); write_reg(root, reg); write_books(root, books)
    lst = base / 'README.md'
    if not lst.exists(): lst.write_text('# Earlier versions\n\nOnly the newest version of a file stays in the course folders. Nothing was deleted; the books may still cite these by name.\n\n| Earlier version | Newer one | Moved |\n|---|---|---|\n', encoding='utf-8')
    with lst.open('a', encoding='utf-8') as f: f.write(f'| {esc(rel(base, out))} | {esc(a.newer)} | {today()} |\n')
    print('moved:', key, '->', rel(root, out))

def cmd_deliver(a):
    root = root_of(a.root); need_system(root)
    new = Path(a.new).expanduser().resolve(); out = inside(root, a.dest)
    if not new.is_file(): die(f'new file not found: {new}')
    make_sub(root, out.parent)
    if not out.parent.is_dir(): die(f'folder does not exist: {rel(root, out.parent)}')
    books = read_books(root); key = rel(root, out)
    # Word keeps a small '~$' file next to an open document (the first letters may be dropped).
    if out.suffix == '.docx' and any((out.parent / n).exists() for n in ('~$' + out.name, '~$' + out.name[1:], '~$' + out.name[2:])):
        die(f'{key} is open in Word. Ask the student to close it, then try again')
    notes = {}
    if out.exists():
        cur, b = md5(out), books.get(key)
        if not b and cur == md5(new):                                   # a book made before this system: only register it
            books[key] = dict(md5=cur, delivered=today())
            if out.suffix == '.docx': books[key]['body'] = N.fingerprint(out)
            write_books(root, books); print('registered, file unchanged:', key); return
        if out.samefile(new): die('the new file and the saved book are the same file; give the newly built file')
        if not b: die(f'{key} exists but was not delivered by this system. Ask the student before touching it')
        if out.suffix == '.docx':
            try: notes = N.extract(out)
            except ValueError as e: die(f'{e}. Ask the student: keep the old file next to the new one, or move that part by hand')
        only_notes = cur != b['md5'] and out.suffix == '.docx' and b.get('body') and N.fingerprint(out) == b['body']
        if cur != b['md5'] and cur != md5(new) and not only_notes and not a.student_agreed:
            die(f'{key} was changed by hand since the last delivery (text, highlights or comments, not only the notes boxes). Ask the student: carry the edits over, or save the new book under another name')
        keep_versions(root, key, out)
    src = new
    if notes:
        src = root / '_system' / 'backups' / '_merged.docx'
        try: N.merge(new, notes, src)
        except ValueError as e: die(f'{e}. Nothing was saved; ask the student where these notes should go')
    try: shutil.copyfile(src, out)
    except PermissionError: die('the file is open in another program (usually Word). Ask the student to close it, then try again')
    if md5(out) != md5(src): die('the saved file does not match; the previous version is in _system/backups')
    books[key] = dict(md5=md5(out), delivered=today())
    if out.suffix == '.docx': books[key]['body'] = N.fingerprint(out)
    write_books(root, books); print('delivered and verified:', key)
    if notes: print(f'own notes carried over: {len(notes)} box(es)')

def keep_versions(root, key, out, n=3):
    """The last three versions of every book: 'previous 1' is the newest."""
    p = lambda i: root / '_system' / 'backups' / (f'previous {i} - ' + key.replace('/', ' - '))
    if p(1).exists() and md5(p(1)) == md5(out): return
    for i in range(n - 1, 0, -1):
        if p(i).exists(): os.replace(p(i), p(i + 1))
    shutil.copyfile(out, p(1))

PROJECT = ('.git', 'node_modules', 'package.json', 'pyvenv.cfg')
def is_project(d): return any((d / x).exists() for x in PROJECT)
def walk(root):
    projects = {}
    def in_project(p):
        for d in p.parents:
            if d == root: return False
            if d not in projects: projects[d] = is_project(d)
            if projects[d]: return True
    for p in sorted(root.rglob('*'), key=lambda x: x.as_posix().lower()):
        r = p.relative_to(root)
        if p.is_file() and r.parts[0] != '_system' and not any(s.startswith('.') for s in r.parts) and p.name.lower() not in SKIP and not p.name.startswith('~$') and not in_project(p): yield p

def esc(s): return (s or '').replace('|', '\\|').replace('\n', ' ')
def href(p): return '<' + p.replace('<', '%3C').replace('>', '%3E') + '>'
def report(root):
    reg, books = read_reg(root), read_books(root)
    files = [rel(root, p) for p in walk(root) if not (len(p.relative_to(root).parts) == 1 and p.name in TOP)]
    known = set(reg) | set(books)
    return reg, books, files, [f for f in files if f not in known], sorted(k for k in known if not (root / k).exists())

def cmd_index(a):
    root = root_of(a.root); need_system(root)
    idx = root / 'INDEX.md'
    if idx.exists() and 'folder.py index' not in idx.read_text(encoding='utf-8', errors='replace'): die("INDEX.md is the student's own file. Ask where it may go (another name or folder), then run this again")
    reg, books, files, new, gone = report(root); known = set(reg) | set(books)
    out = ['# INDEX: where everything is', '', 'Made by `_system/engine/folder.py index`. Do not edit by hand; run it again after any change.',
           '', 'Rules and choices: [CLAUDE.md](CLAUDE.md) · What is done and open: [STATUS.md](STATUS.md)', '',
           f'Updated {today()} · {len(files)} files. After the dot: where the file is used. Source and date of each file: `_system/register.csv`.', '']
    groups = {}
    for f in files: groups.setdefault('/'.join(f.split('/')[:-1]) or '(top level)', []).append(f)
    course = None
    for g in sorted(groups, key=str.lower):
        parts = g.split('/'); head = '/'.join(parts[:2])
        if head != course: out += [f'## {" · ".join(parts[:2])}', '']; course = head
        if len(parts) > 2: out += [f'### {"/".join(parts[2:])}', '']
        for f in groups[g]:
            r = reg.get(f, {}); used = esc(r.get('used_in'))
            out.append(f'- [{f.split("/")[-1]}]({href(f)})' + (f' · {used}' if used else '') + ('' if f in known else ' · **not registered**'))
        out.append('')
    if new: out += ['## Not registered yet', '', 'Files someone added by hand. Ask where they belong, or register them during the next update.', ''] + [f'- {f}' for f in new] + ['']
    if gone: out += ['## Registered but missing', ''] + [f'- {f}' for f in gone] + ['']
    out += ['## Where the book data lives', '', '`_system/books/<semester> - <course>/` holds the text of each book as small modules; `_system/engine/` holds the code that turns them into Word files.', '']
    (root / 'INDEX.md').write_text('\n'.join(out), encoding='utf-8')
    print(f'INDEX.md: {len(files)} files, {len(new)} not registered, {len(gone)} missing')
    for f in new: print('  not registered:', f)
    for f in gone: print('  missing:', f)

def cmd_check(a):
    root = root_of(a.root); cmd_index(a); bad = 0
    for k, b in read_books(root).items():
        p = root / k
        if p.exists() and md5(p) != b['md5']:
            if p.suffix == '.docx' and b.get('body') and N.fingerprint(p) == b['body']: print('  own notes added (safe, carried over at the next save):', k)
            else: print('  edited by hand since delivery:', k); bad += 1
    for n in TOP:
        p = root / n
        if not p.exists(): print('  guide file missing:', n); bad += 1
        elif '{{' in p.read_text(encoding='utf-8'): print('  still has empty {{...}} fields:', n); bad += 1
    print('engine version', version(root / '_system' / 'engine'), '| check:', 'needs attention' if bad else 'ok'); sys.exit(1 if bad else 0)

def main():
    for s in (sys.stdout, sys.stderr):
        if hasattr(s, 'reconfigure'): s.reconfigure(encoding='utf-8')
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sp = ap.add_subparsers(dest='cmd', required=True)
    def add(name, fn, *args):
        p = sp.add_parser(name); p.set_defaults(fn=fn)
        for x in args: p.add_argument(x)
        return p
    add('init', cmd_init, 'root'); add('add-course', cmd_add_course, 'root', 'semester', 'course')
    add('retire', cmd_retire, 'root', 'path').add_argument('--newer', required=True)
    f = add('file', cmd_file, 'root', 'src', 'dest')
    for o in ['--no', '--date', '--source', '--title', '--note']: f.add_argument(o)
    f.add_argument('--keep-name', action='store_true', help='no number or date in the name (General info, special folders)')
    f.add_argument('--move', action='store_true', help='remove the original after a verified copy')
    add('used', cmd_used, 'root', 'path', 'where')
    d = add('deliver', cmd_deliver, 'root', 'new', 'dest'); d.add_argument('--student-agreed', action='store_true', help='only after the student said the hand-edited copy may be replaced')
    add('index', cmd_index, 'root'); add('check', cmd_check, 'root')
    a = ap.parse_args(); a.fn(a)
if __name__ == '__main__': main()
