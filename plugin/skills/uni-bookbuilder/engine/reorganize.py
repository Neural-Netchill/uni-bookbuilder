#!/usr/bin/env python3
"""reorganize.py: moves the files a student already has into the study folder structure. Standard library only.

  scan    ROOT [--from "other folder"]   list every file in ROOT (or in the other folder) in _system/reorganize/plan.csv
  preview ROOT                           check the filled-in plan and write the old-to-new list for the student
  apply   ROOT --student-agreed          back up, move, verify, register; puts everything back if a step fails
  undo    ROOT                           put the files of the last move back where they were

plan.csv, one row per file. Fill in: action = move, leave or ? (not decided yet), new = path inside ROOT, and if known date (YYYY-MM-DD) and note.
Files from another folder (--from) are copied: the originals stay where they are. Nothing is ever deleted or overwritten.
"""
import argparse, csv, datetime, json, os, shutil, sys, zipfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent)); import folder as F
COLS = ['action', 'old', 'new', 'date', 'note', 'same_as', 'size', 'changed', 'md5']
def place(root): return root / '_system' / 'reorganize'

def files(base, root):
    """(files, left alone). Program projects, links and hidden folders are never taken apart."""
    got, left = [], []
    for d, dirs, names in os.walk(base):
        p = Path(d); keep = []
        for n in sorted(dirs):
            q = p / n
            if q == root / '_system' or q == root and base != root: continue
            if n.startswith('.') or q.is_symlink(): left.append((q, 'hidden folder or link'))
            elif F.is_project(q): left.append((q, 'program project, kept whole'))
            else: keep.append(n)
        dirs[:] = keep
        for n in sorted(names):
            q = p / n
            if n.startswith('.') or n.lower() in F.SKIP: continue
            if n.startswith('~$'): F.die(f'{q.name[2:]} seems to be open in Word, Excel or PowerPoint. Ask the student to close it, then scan again')
            if q.is_symlink(): left.append((q, 'link')); continue
            got.append(q)
    return got, left

def read_plan(root):
    p = place(root) / 'plan.csv'
    if not p.exists(): F.die('no plan yet; run scan first')
    with open(p, newline='', encoding='utf-8-sig') as f: rows = list(csv.DictReader(f))
    return json.loads((place(root) / 'scan.json').read_text(encoding='utf-8')), rows

def cmd_scan(a):
    root = Path(a.root).expanduser().resolve()
    if not root.is_dir(): F.die(f'folder not found: {root}')
    base = Path(a.src).expanduser().resolve() if a.src else root
    if not base.is_dir(): F.die(f'folder not found: {base}')
    if base != root and root in base.parents: F.die('that folder is already inside the study folder; scan without --from')
    if len(base.parts) < 3 or base == Path.home(): F.die('that is a whole drive or home folder; pick the folder with the course files')
    got, left = files(base, root); pl = place(root); before = {}
    if (pl / 'plan.csv').exists():
        s, rows = read_plan(root)
        if s['base'] == str(base): before = {(r['old'], r['md5']): r for r in rows}
    pl.mkdir(parents=True, exist_ok=True)
    known = set(F.read_reg(root)) | set(F.read_books(root)) if base == root else set()
    top = lambda r: base == root and r in F.TOP and (root / 'CLAUDE.md').exists() and 'uni-bookbuilder' in (root / 'CLAUDE.md').read_text(encoding='utf-8', errors='replace')
    first, rows = {}, []
    for p in got:
        r = p.relative_to(base).as_posix(); h = F.md5(p); st = p.stat(); old = before.get((r, h), {})
        if top(r): continue
        rows.append(dict(action=old.get('action') or ('leave' if r in known else '?'), old=r, new=old.get('new', ''), date=old.get('date', ''), note=old.get('note', '') or ('already in the system' if r in known else ''),
                         same_as=first.get(h, ''), size=st.st_size, changed=datetime.date.fromtimestamp(st.st_mtime).isoformat(), md5=h)); first.setdefault(h, r)
    with open(pl / 'plan.csv', 'w', newline='', encoding='utf-8-sig') as f: w = csv.DictWriter(f, COLS); w.writeheader(); w.writerows(rows)
    (pl / 'scan.json').write_text(json.dumps(dict(base=str(base), copy=base != root, left=[[q.relative_to(base).as_posix(), why] for q, why in left]), ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'{len(rows)} files, {sum(r["size"] for r in rows) / 1e6:.1f} MB, {sum(bool(r["same_as"]) for r in rows)} duplicates, {sum(r["action"] == "?" for r in rows)} to decide')
    for q, why in left: print(f'  left alone: {q.relative_to(base).as_posix()} ({why})')
    print('fill in', pl / 'plan.csv')

def check(root):
    s, rows = read_plan(root); base = Path(s['base']); bad, seen, todo = [], {}, []
    for r in rows:
        if r['action'] == 'leave': continue
        if r['action'] != 'move': bad.append(f'not decided: {r["old"]}'); continue
        new = (r['new'] or '').strip().replace('\\', '/'); r['new'] = new; parts = new.split('/')
        if not new or new.startswith('/') or ':' in new or any(x in ('', '.', '..') or x != F.clean(x) for x in parts): bad.append(f'not a usable path: {r["old"]} -> "{new}"'); continue
        if parts[0] == '_system' and parts[1:2] != ['archive']: bad.append(f'_system is not for course files (only _system/archive): {new}')
        if len(parts) == 1 and new in F.TOP: bad.append(f'{new} is a guide file of the system; give the student\'s own file another place')
        if Path(new).suffix.lower() != Path(r['old']).suffix.lower(): bad.append(f'the file type changes: {r["old"]} -> {new}')
        if r['date']:
            try: datetime.date.fromisoformat(r['date'])
            except ValueError: bad.append(f'date must be YYYY-MM-DD: {r["old"]}')
        k = new.lower()
        if k in seen: bad.append(f'two files want the same place: {seen[k]} and {r["old"]} -> {new}')
        seen[k] = r['old']; src, out = base / r['old'], root / new
        if not s['copy'] and r['old'] == new: r['action'] = 'leave'; continue
        if not src.is_file(): bad.append(f'no longer there, scan again: {r["old"]}'); continue
        if out.exists() and not (not s['copy'] and out.samefile(src)): bad.append(f'the place is taken: {new}. Use the next letter or another name')
        up = out.parent
        while up != root:
            if up.is_file(): bad.append(f'a file is in the way of the folder {F.rel(root, up)}')
            up = up.parent
        if len(str(out)) > 240: bad.append(f'path too long for Windows ({len(str(out))}): {new}')
        todo.append(r)
    return s, base, rows, todo, bad

def cmd_preview(a):
    root = F.root_of(a.root); s, base, rows, todo, bad = check(root)
    if bad: F.die(f'{len(bad)} thing(s) to fix in plan.csv\n  ' + '\n  '.join(bad[:40]))
    stay = [r for r in rows if r['action'] == 'leave']; e = F.esc
    out = ['# Old to new', '', f'{len(todo)} files are {"copied (the originals stay)" if s["copy"] else "moved"}, {len(stay)} stay where they are. Nothing has happened yet.', '']
    groups = {}
    for r in todo: groups.setdefault('/'.join(r['new'].split('/')[:-1]) or '(top level)', []).append(r)
    for g in sorted(groups, key=str.lower): out += [f'## {g}', '', '| Now | Becomes | Note |', '|---|---|---|'] + [f'| {e(r["old"])} | {e(r["new"].split("/")[-1])} | {e(r["note"])} |' for r in groups[g]] + ['']
    dup = [r for r in rows if r['same_as']]
    if dup: out += ['## Duplicates', '', 'Exactly the same file twice. Both are kept unless you say otherwise.', ''] + [f'- {r["old"]} = {r["same_as"]}' for r in dup] + ['']
    if stay or s['left']: out += ['## Stays as it is', ''] + [f'- {r["old"]}' + (f' ({r["note"]})' if r['note'] else '') for r in stay] + [f'- {q}/ ({why})' for q, why in s['left']] + ['']
    p = place(root) / 'Old to new list.md'; p.write_text('\n'.join(out), encoding='utf-8')
    print(f'plan is ok: {len(todo)} to {"copy" if s["copy"] else "move"}, {len(stay)} stay. Show the student: {p}')

def remap(root, pairs):
    reg, books = F.read_reg(root), F.read_books(root)
    for o, n in pairs:
        if o in reg: reg[n] = dict(reg.pop(o), path=n)
        if o in books: books[n] = books.pop(o)
    F.write_reg(root, reg)
    if books: F.write_books(root, books)

def prune(root, folders):
    """Removes folders that the move left empty. rmdir refuses anything that still has something in it."""
    for d in sorted(folders, key=lambda x: -len(x.parts)):
        while d != root and root in d.parents:
            try: d.rmdir()
            except OSError: break
            d = d.parent

def moves(root, pairs):
    done = []
    try:
        for o, n in pairs:
            A, B = root / o, root / n
            if B.exists() and not B.samefile(A): raise OSError(f'the place is taken: {n}')
            B.parent.mkdir(parents=True, exist_ok=True); os.rename(A, B); done.append((o, n))
    except OSError as e:
        for o, n in reversed(done): (root / o).parent.mkdir(parents=True, exist_ok=True); os.rename(root / n, root / o)
        prune(root, {(root / n).parent for o, n in pairs})
        F.die(f'{e}. Everything was put back. Usually a file is open: ask the student to close it, then try again')

def cmd_apply(a):
    root = F.root_of(a.root); s, base, rows, todo, bad = check(root)
    if bad: F.die('the plan has open points; run preview')
    if not a.student_agreed: F.die('show the student the old-to-new list first; after their yes, add --student-agreed')
    if not todo: F.die('nothing to move')
    changed = [r['old'] for r in todo if F.md5(base / r['old']) != r['md5']]
    if changed: F.die('changed since the scan, scan again: ' + '; '.join(changed[:5]))
    size = sum(int(r['size']) for r in todo); free = shutil.disk_usage(root).free; stamp = datetime.datetime.now().strftime('%Y-%m-%d %H%M%S')
    if (s['copy'] or not a.no_backup) and free < size * 1.1 + 5e7: F.die(f'not enough room ({free / 1e6:.0f} MB free, {size / 1e6:.0f} MB needed). ' + ('' if s['copy'] else 'Ask the student to free some, or whether to go on without a backup (--no-backup)'))
    if s['copy']:
        for r in todo:
            out = root / r['new']; out.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(base / r['old'], out)
            if F.md5(out) != r['md5']: F.die(f'the copy of {r["old"]} is not identical. The originals are untouched; check the disk, remove what was copied and start again')
    else:
        if not a.no_backup:
            z = root / '_system' / 'backups' / f'Before reorganizing {stamp}.zip'; z.parent.mkdir(parents=True, exist_ok=True)
            with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED, strict_timestamps=False) as f:
                for r in todo: f.write(root / r['old'], r['old'])
            with zipfile.ZipFile(z) as f:
                if f.testzip() or len(f.namelist()) != len(todo): F.die('the backup is not complete; nothing was moved')
            print('backup:', F.rel(root, z))
        pairs = [(r['old'], r['new']) for r in todo]; moves(root, pairs)
        wrong = [r['new'] for r in todo if F.md5(root / r['new']) != r['md5']]
        if wrong: moves(root, [(n, o) for o, n in pairs]); F.die('some files changed during the move, so everything was put back: ' + '; '.join(wrong[:5]))
        remap(root, pairs); prune(root, {(root / o).parent for o, n in pairs})
        (place(root) / 'last move.json').write_text(json.dumps(pairs, ensure_ascii=False, indent=1), encoding='utf-8')
    reg, books = F.read_reg(root), F.read_books(root)
    for r in rows:
        stays = r['action'] == 'leave'; n = r['old'] if stays else r['new']
        if stays and s['copy'] or n.startswith('_system/') or n in reg or n in books: continue
        reg[n] = dict(path=n, date=r['date'], source=f'copied from {base.name}' if s['copy'] else f'in the folder before {F.today()}', added=F.today(), used_in='', note=r['note'])
    F.write_reg(root, reg); os.replace(place(root) / 'plan.csv', place(root) / f'plan {stamp}.csv')
    print(f'{len(todo)} files {"copied" if s["copy"] else "moved"} and verified, all identical. Now run folder.py init, add-course for each course, and index')

def cmd_undo(a):
    root = F.root_of(a.root); p = place(root) / 'last move.json'
    if not p.exists(): F.die('no move to undo (copied files: the originals never moved)')
    pairs = [(n, o) for o, n in json.loads(p.read_text(encoding='utf-8'))]
    gone = [n for n, o in pairs if not (root / n).exists()]
    if gone: F.die('moved or renamed since, put these back by hand first: ' + '; '.join(gone[:5]))
    taken = [o for n, o in pairs if (root / o).exists() and not (root / o).samefile(root / n)]
    if taken: F.die('the old place is taken: ' + '; '.join(taken[:5]))
    moves(root, pairs); remap(root, pairs); prune(root, {(root / n).parent for n, o in pairs}); os.replace(p, place(root) / 'undone move.json')
    print(f'{len(pairs)} files are back where they were')

def main():
    for x in (sys.stdout, sys.stderr):
        if hasattr(x, 'reconfigure'): x.reconfigure(encoding='utf-8')
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); sp = ap.add_subparsers(dest='cmd', required=True)
    for n, fn in [('scan', cmd_scan), ('preview', cmd_preview), ('apply', cmd_apply), ('undo', cmd_undo)]:
        q = sp.add_parser(n); q.add_argument('root'); q.set_defaults(fn=fn)
        if n == 'scan': q.add_argument('--from', dest='src')
        if n == 'apply': q.add_argument('--student-agreed', action='store_true'); q.add_argument('--no-backup', action='store_true', help='only if there is no room and the student said yes')
    a = ap.parse_args(); a.fn(a)
if __name__ == '__main__': main()
