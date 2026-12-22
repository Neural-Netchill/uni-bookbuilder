# sheet.py out.png page1.png page2.png ... : contact sheet (2 columns) to look at rendered pages quickly.
import sys
from PIL import Image
out, fs = sys.argv[1], sys.argv[2:]
ims = [Image.open(f).convert('RGB') for f in fs]
W = 800
ims = [im.resize((W, int(im.height * W / im.width))) for im in ims]
rows = (len(ims) + 1) // 2
hs = [max(ims[r * 2 + c].height for c in range(2) if r * 2 + c < len(ims)) for r in range(rows)]
sh = Image.new('RGB', (W * 2, sum(hs)), 'white'); y = 0
for r in range(rows):
    for c in range(2):
        i = r * 2 + c
        if i < len(ims): sh.paste(ims[i], (c * W, y))
    y += hs[r]
sh.save(out)
