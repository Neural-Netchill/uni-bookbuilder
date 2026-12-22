# post.py raw.docx out.docx : makes equations black (Cambria Math) and renumbers bookmark ids uniquely.
import zipfile, re, sys
src, dst = sys.argv[1], sys.argv[2]
zin = zipfile.ZipFile(src); zout = zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED)
for it in zin.infolist():
    data = zin.read(it.filename)
    if it.filename == 'word/document.xml':
        x = data.decode('utf8')
        n = x.count('<m:r>')
        x = x.replace('<m:r>', '<m:r><w:rPr><w:rFonts w:ascii="Cambria Math" w:hAnsi="Cambria Math"/><w:color w:val="000000"/></w:rPr>')
        cnt = [0]; stack = []
        def rep(m):
            if m.group(1) == 'Start':
                cnt[0] += 1; stack.append(cnt[0])
                return m.group(0).replace('w:id="' + m.group(2) + '"', 'w:id="' + str(cnt[0]) + '"', 1)
            i = stack.pop()
            return m.group(0).replace('w:id="' + m.group(2) + '"', 'w:id="' + str(i) + '"', 1)
        x = re.sub(r'<w:bookmark(Start|End) [^>]*?w:id="(\d+)"[^>]*?/>', rep, x)
        print('equation runs recoloured', n, '| bookmarks', cnt[0])
        data = x.encode('utf8')
    zout.writestr(it, data)
zout.close()
