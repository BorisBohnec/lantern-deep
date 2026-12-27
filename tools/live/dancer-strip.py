"""The Dancer's drawn pictures, for a page without the cubes: a small strip cut from her cube photographs, right view only.
   python3 tools/live/dancer-strip.py   (after cubes/dancer3d.js has changed; writes src/js/data/dancer-art.js)"""
import base64, io, json, os
from PIL import Image
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
FW = 80
# The drawn heroes stand on the lower edge of their frame, so she moves down by what lift says.
js = open(os.path.join(ROOT, 'cubes', 'dancer3d.js')).read()
A = json.loads(js[js.index('= {') + 2:].strip().rstrip(';'))
DOWN = round(-A['lift'] / A['size'] * FW)
sheet = Image.open(io.BytesIO(base64.b64decode(A['src'].split(',')[1]))).convert('RGBA')
x, y, w, h = A['cut']
cells = []
def take(L):
    out = []
    for k in L:
        f = Image.new('RGBA', (A['full'],) * 2)
        f.paste(sheet.crop((k % A['cols'] * w, k // A['cols'] * h, k % A['cols'] * w + w, k // A['cols'] * h + h)), (x, y))
        f = f.resize((FW, FW), Image.BOX)
        f.putalpha(f.getchannel('A').point(lambda v: 255 if v > 110 else 0))
        g = Image.new('RGBA', (FW, FW))
        g.paste(f, (0, DOWN))
        out.append(len(cells))
        cells.append(g)
    return out
E = dict(fw=FW, size=A['size'], lift=0, icon=[round(v * FW / A['full']) for v in A['icon']])
E['icon'][1] += DOWN
E['idle'], E['walk'] = take(A['idle'][::2]), take(A['walk'][::2])
E['anims'] = {k: take(L[1::2]) for k, L in A['anims'].items()}
strip = Image.new('RGBA', (FW * len(cells), FW))
for i, f in enumerate(cells):
    strip.paste(f, (i * FW, 0))
buf = io.BytesIO()
strip.quantize(64, method=Image.Quantize.FASTOCTREE).save(buf, 'PNG', optimize=True)
E['src'] = 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()
out = '// Made by tools/live/dancer-strip.py from her cube photographs: change it there.\nconst DANCER_ART = ' + json.dumps(E) + ';\n'
open(os.path.join(ROOT, 'src', 'js', 'data', 'dancer-art.js'), 'w').write(out)
print(len(cells), 'frames,', len(out) // 1024, 'KB')
