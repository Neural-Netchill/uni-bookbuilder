# check.py out.docx : every internal link points to an existing bookmark, no bookmark twice,
# no unconverted markup left in the text (⟪AI⟫ in a heading or calc line, ** markers, [x](#y) not turned into a link).
import sys, zipfile, re, collections
sys.stdout.reconfigure(encoding="utf-8")
x = zipfile.ZipFile(sys.argv[1]).read('word/document.xml').decode('utf8')
bm = re.findall(r'<w:bookmarkStart [^>]*w:name="([^"]+)"', x)
anc = re.findall(r'w:anchor="([^"]+)"', x)
c = collections.Counter(bm)
dups = [k for k, v in c.items() if v > 1]
missing = sorted(set(a for a in anc if a not in c))
text = ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', x))
leftovers = {'⟪AI⟫': text.count('⟪AI⟫'), '**': text.count('**'), '](#': text.count('](#')}
leftovers.update({w: text.count(w) for w in ('{{', 'TODO', 'Not checked yet', 'undefined')})
bad = {k: v for k, v in leftovers.items() if v}
long = [b for b in c if len(b) > 40]
print('bookmarks', len(bm), '| links', len(anc), '| duplicates', dups, '| missing', missing, '| raw markup left', bad or 'none')
if long: print('anchors over 40 characters (Word cuts them):', long)
sys.exit(1 if dups or missing or bad or long else 0)
