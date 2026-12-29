# Draws Town Blocks, Pixel Town's own letters: python3 tools/town-blocks.py -> pixel-town/fonts/town-blocks.woff2
# (needs fonttools and brotli). Capitals and figures are 5 x 7 pixels, small letters 5 high with two below the line. One
# pixel is 100 units and the letter is 1000, so at 20px a pixel is 2px. The bold is the same letters, one pixel thicker. The whole alphabet was drawn for this theme.
import os
import unicodedata
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

PX, EM, ASC, DESC = 100, 1000, 1000, -300
G = {}


def rows(text):
    """Letters side by side, separated by two spaces; the first line names them."""
    lines = [l for l in text.strip('\n').split('\n')]
    names = lines[0].split()
    body = [l.split() for l in lines[1:]]
    for i, n in enumerate(names):
        G[n] = [r[i] for r in body]


rows('''
A B C D E F G H I
.###. ####. .###. ####. ##### ##### .###. #...# ###
#...# #...# #...# #...# #.... #.... #...# #...# .#.
#...# #...# #.... #...# #.... #.... #.... #...# .#.
##### ####. #.... #...# ####. ####. #.### ##### .#.
#...# #...# #.... #...# #.... #.... #...# #...# .#.
#...# #...# #...# #...# #.... #.... #...# #...# .#.
#...# ####. .###. ####. ##### #.... .###. #...# ###
''')
rows('''
J K L M N O P Q R
...## #...# #.... #...# #...# .###. ####. .###. ####.
....# #..#. #.... ##.## ##..# #...# #...# #...# #...#
....# #.#.. #.... #.#.# #.#.# #...# #...# #...# #...#
....# ##... #.... #.#.# #.#.# #...# ####. #...# ####.
....# #.#.. #.... #...# #..## #...# #.... #.#.# #.#..
#...# #..#. #.... #...# #...# #...# #.... #..#. #..#.
.###. #...# ##### #...# #...# .###. #.... .##.# #...#
''')
rows('''
S T U V W X Y Z
.###. ##### #...# #...# #...# #...# #...# #####
#...# ..#.. #...# #...# #...# #...# #...# ....#
#.... ..#.. #...# #...# #...# .#.#. .#.#. ...#.
.###. ..#.. #...# #...# #.#.# ..#.. ..#.. ..#..
....# ..#.. #...# #...# #.#.# .#.#. ..#.. .#...
#...# ..#.. #...# .#.#. ##.## #...# ..#.. #....
.###. ..#.. .###. ..#.. #...# #...# ..#.. #####
''')
rows('''
0 1 2 3 4 5 6 7 8 9
.###. ..#.. .###. .###. ...#. ##### .###. ##### .###. .###.
#...# .##.. #...# #...# ..##. #.... #...# ....# #...# #...#
#...# ..#.. ....# ....# .#.#. ####. #.... ...#. #...# #...#
#...# ..#.. ...#. ..##. #..#. ....# ####. ...#. .###. .####
#...# ..#.. ..#.. ....# ##### ....# #...# ..#.. #...# ....#
#...# ..#.. .#... #...# ...#. #...# #...# ..#.. #...# #...#
.###. .###. ##### .###. ...#. .###. .###. ..#.. .###. .###.
''')
rows('''
a b c d e f g h dotlessi
..... #.... ..... ....# ..... ..## ..... #.... .
..... #.... ..... ....# ..... .#.. ..... #.... .
.###. ####. .###. .#### .###. #### .#### ####. #
....# #...# #...# #...# #...# .#.. #...# #...# #
.#### #...# #.... #...# ##### .#.. #...# #...# #
#...# #...# #...# #...# #.... .#.. #...# #...# #
.#### ####. .###. .#### .###. .#.. .#### #...# #
..... ..... ..... ..... ..... .... ....# ..... .
..... ..... ..... ..... ..... .... .###. ..... .
''')
rows('''
dotlessj k l m n o p q r
... #... #. ....... ..... ..... ..... ..... ....
... #... #. ....... ..... ..... ..... ..... ....
..# #..# #. ######. ####. .###. ####. .#### #.##
..# #.#. #. #..#..# #...# #...# #...# #...# ##..
..# ##.. #. #..#..# #...# #...# #...# #...# #...
..# #.#. #. #..#..# #...# #...# #...# #...# #...
..# #..# .# #..#..# #...# .###. ####. .#### #...
..# .... .. ....... ..... ..... #.... ....# ....
##. .... .. ....... ..... ..... #.... ....# ....
''')
rows('''
s t u v w x y z
..... .#.. ..... ..... ....... ..... ..... .....
..... .#.. ..... ..... ....... ..... ..... .....
.#### #### #...# #...# #..#..# #...# #...# #####
#.... .#.. #...# #...# #..#..# .#.#. #...# ...#.
.###. .#.. #...# #...# #..#..# ..#.. #...# ..#..
....# .#.. #...# .#.#. #..#..# .#.#. #...# .#...
####. ..## .#### ..#.. .##.##. #...# .#### #####
..... .... ..... ..... ....... ..... ....# .....
..... .... ..... ..... ....... ..... .###. .....
''')
rows('''
. , : ; ! ? ' " ( ) [ ] / \\ -
. .. . .. # .###. # #.# .# #. ## ## ....# #.... ....
. .. . .. # #...# # #.# #. .# #. .# ...#. #.... ....
. .. # .# # ....# . ... #. .# #. .# ...#. .#... ....
. .. . .. # ...#. . ... #. .# #. .# ..#.. ..#.. ####
. .. . .. # ..#.. . ... #. .# #. .# .#... ...#. ....
. .. . .. . ..... . ... #. .# #. .# .#... ....# ....
# .# # .# # ..#.. . ... .# #. ## ## #.... ....# ....
. #. . #. . ..... . ... .. .. .. .. ..... ..... ....
''')
rows('''
+ = _ < > * # % & @ $ ^ ` ~ | { }
..... .... ..... ...# #... ..... .#.#. ##..# .##.. .###. ..#.. ..#.. #. ..... # ..# #..
..#.. .... ..... ..#. .#.. #.#.# .#.#. ##..# #..#. #...# .#### .#.#. .# ..... # .#. .#.
..#.. #### ..... .#.. ..#. .###. ##### ...#. #.#.. #.### #.#.. #...# .. .#..# # .#. .#.
##### .... ..... #... ...# ##### .#.#. ..#.. .#... #.#.# .###. ..... .. #.#.# # #.. ..#
..#.. #### ..... .#.. ..#. .###. ##### .#... #.#.# #.### ..#.# ..... .. #..#. # .#. .#.
..#.. .... ..... ..#. .#.. #.#.# .#.#. #..## #..#. #.... ####. ..... .. ..... # .#. .#.
..... .... ##### ...# #... ..... .#.#. #..## .##.# .###. ..#.. ..... .. ..... # ..# #..
''')
rows('''
– — ‘ ’ “ ” … • · × ÷ → ← ↑ ↓ ✓ ▾ ° €
.... ...... .# .# .#..# .#.#. ..... ... . ..... ..... ..... ..... ..#.. ..#.. ..... ..... .#. ..###
.... ...... #. .# #..#. .#.#. ..... ... . #...# ..#.. ..#.. ..#.. .###. ..#.. ....# ..... #.# .#...
.... ...... #. #. #..#. #.#.. ..... .#. . .#.#. ..... ...#. .#... #.#.# ..#.. ....# ##### .#. ####.
#### ###### .. .. ..... ..... ..... ### # ..#.. ##### ##### ##### ..#.. ..#.. ...#. .###. ... .#...
.... ...... .. .. ..... ..... ..... .#. . .#.#. ..... ...#. .#... ..#.. #.#.# #..#. ..#.. ... ####.
.... ...... .. .. ..... ..... ..... ... . #...# ..#.. ..#.. ..#.. ..#.. .###. .##.. ..... ... .#...
.... ...... .. .. ..... ..... #.#.# ... . ..... ..... ..... ..... ..#.. ..#.. ..#.. ..... ... ..###
''')
rows('''
ß æ œ ø Ø Æ Œ đ Đ ð þ Þ ł Ł ħ Ħ £ ¿ ¡
.##.. ....... ....... ..... .###. .###### .###### ...## ####. .#.#. #.... #.... .#. .#... ###.. #...# ..##. ..#.. #
#..#. ....... ....... ..... #..## #..#... #..#... ....# .#..# ..#.. #.... ####. .#. .#... .#... ##### .#..# ..... .
#.#.. .##.##. .##.##. .###. #..## #..#... #..#... .#### .#..# .#.#. ####. #...# .## .##.. .###. #...# .#... ..#.. #
#..#. ...#..# #..#..# #..## #.#.# ######. #..###. #...# ###.# ...#. #...# #...# ##. ##... .#..# ##### ####. .#... #
#...# .###### #..#### #.#.# ##..# #..#... #..#... #...# .#..# .#### #...# ####. .#. .#... .#..# #...# .#... #.... #
#...# #..#... #..#... ##..# ##..# #..#... #..#... #...# .#..# #...# #...# #.... .#. .#... .#..# #...# .#... #...# #
#.##. .##.##. .##.##. .###. .###. #..#### .###### .#### ####. .###. ####. #.... ..# .#### .#..# #...# ##### .###. #
..... ....... ....... ..... ..... ....... ....... ..... ..... ..... #.... ..... ... ..... ..... ..... ..... ..... .
..... ....... ....... ..... ..... ....... ....... ..... ..... ..... #.... ..... ... ..... ..... ..... ..... ..... .
''')
# Letters that would close up in bold are drawn wider for it.
WIDE = {
    'M': ['#.....#', '##...##', '#..#..#', '#..#..#', '#.....#', '#.....#', '#.....#'],
    'W': ['#..#..#'] * 6 + ['.##.##.'],
    'N': ['#....#', '##...#', '#.#..#', '#..#.#', '#...##', '#....#', '#....#'],
}
# Marks: rows above the letter (bottom row last), or below it.
UP = {'\u0300': ['#.', '.#'], '\u0301': ['.#', '#.'], '\u0302': ['.#.', '#.#'], '\u0303': ['.#.#', '#.#.'], '\u0308': ['#.#'], '\u030a': ['.#.', '#.#', '.#.'],
      '\u030c': ['#.#', '.#.'], '\u0306': ['#..#', '.##.'], '\u0304': ['###'], '\u0307': ['#'], '\u030b': ['.#.#', '#.#.'], '\u0309': ['##', '.#'], '\u0311': ['.##.', '#..#'], '\u030f': ['#.#.', '.#.#'], '\u0312': ['.#', '#.'], '\u0313': ['.#', '#.']}
DOWN = {'\u0327': ['.#.', '##.'], '\u0328': ['#..', '.##'], '\u0323': ['...', '.#.'], '\u0326': ['.#', '#.'], '\u0331': ['...', '###'], '\u032d': ['.#.', '#.#']}


def cells(name):
    """Lit pixels of a letter as (x, y), y up from the line, and its width."""
    g = G[name]
    return {(x, 6 - r) for r, row in enumerate(g) for x, c in enumerate(row) if c == '#'}, max(len(r) for r in g)


def shape(ch):
    if ch == 'i' or ch == 'j':
        s, w = cells('dotless' + ch)
        return s | {(w - 1, 6)}, w
    if ch in G:
        return cells(ch)
    parts = unicodedata.normalize('NFD', ch)
    if len(parts) < 2 or any(m not in UP and m not in DOWN for m in parts[1:]):
        return None
    base, above = parts[0], any(m in UP for m in parts[1:])
    if not (base in G or base in 'ij'):
        return None
    s, w = cells('dotless' + base) if base in 'ij' and above else shape(base)
    s = set(s)
    left = 0
    for m in parts[1:]:
        art = UP.get(m) or DOWN[m]
        mw = len(art[0])
        x0 = (w - mw) // 2 if w % 2 == mw % 2 else (w - mw + 1) // 2
        if m in UP:
            top = max(y for _, y in s)
            y0 = max(top, 4) + 1 + (len(art) if top < 6 or len(art) < 3 else len(art) - 1)
            if top >= 6 and len(art) < 3:
                y0 = top + 1 + len(art)
        else:
            y0 = min(0, min(y for _, y in s)) - 1
            if m == '\u0328':
                x0 = w - mw + 1
        for r, row in enumerate(art):
            for x, c in enumerate(row):
                if c == '#':
                    s.add((x0 + x, y0 - r))
                    left = min(left, x0 + x)
    if left < 0:
        s = {(x - left, y) for x, y in s}
    return s, max(w - left, max(x for x, _ in s) + 1)


def outline(s):
    """Edges of the lit area, joined into closed outlines, so that neighbouring pixels never show a seam."""
    edges = {}
    for x, y in s:
        for (dx, dy), (a, b) in {(0, -1): ((1, 0), (0, 0)), (-1, 0): ((0, 0), (0, 1)), (0, 1): ((0, 1), (1, 1)), (1, 0): ((1, 1), (1, 0))}.items():
            if (x + dx, y + dy) not in s:
                edges.setdefault((x + a[0], y + a[1]), []).append((x + b[0], y + b[1]))
    pen = TTGlyphPen(None)
    while edges:
        start = next(iter(edges))
        path, at, came = [start], start, None
        while True:
            outs = edges[at]
            # Where two pixels touch by a corner, turn right, which keeps them apart.
            nxt = outs[0] if len(outs) == 1 or came is None else max(outs, key=lambda n: -((came[0]) * (n[1] - at[1]) - (came[1]) * (n[0] - at[0])))
            outs.remove(nxt)
            if not outs:
                del edges[at]
            came = (nxt[0] - at[0], nxt[1] - at[1])
            at = nxt
            if at == start:
                break
            path.append(at)
        keep = [p for i, p in enumerate(path) if not ((path[i - 1][0] == p[0] == path[(i + 1) % len(path)][0]) or (path[i - 1][1] == p[1] == path[(i + 1) % len(path)][1]))]
        pen.moveTo((keep[0][0] * PX, keep[0][1] * PX))
        for p in keep[1:]:
            pen.lineTo((p[0] * PX, p[1] * PX))
        pen.closePath()
    return pen.glyph()


def build(out, bold=False):
    chars = [chr(c) for c in [*range(0x21, 0x7f), *range(0xa1, 0x250), *range(0x1e00, 0x1f00), *map(ord, '–—‘’“”…•→←↑↓✓▾€')]]
    if bold:
        G.update(WIDE)
    glyphs, widths, cmap = {'.notdef': outline({(x, y) for x in range(4) for y in range(7) if x in (0, 3) or y in (0, 6)}), 'space': TTGlyphPen(None).glyph()}, {'.notdef': 500, 'space': 400}, {0x20: 'space', 0xa0: 'space'}
    for ch in chars:
        got = shape(ch)
        if not got or not got[0]:
            continue
        s, w = got
        if bold:
            s, w = s | {(x + 1, y) for x, y in s}, w + 1
        n = f'u{ord(ch):04X}'
        glyphs[n], widths[n], cmap[ord(ch)] = outline(s), (w + 1) * PX, n
    fb = FontBuilder(EM, isTTF=True)
    fb.setupGlyphOrder(list(glyphs))
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics({n: (w, getattr(glyphs[n], 'xMin', 0) or 0) for n, w in widths.items()})
    fb.setupHorizontalHeader(ascent=ASC, descent=DESC)
    fb.setupNameTable({'familyName': 'Town Blocks', 'styleName': 'Bold' if bold else 'Regular', 'copyright': 'Drawn for the PolyKit theme Pixel Town.'})
    fb.setupOS2(sTypoAscender=ASC, sTypoDescender=DESC, sTypoLineGap=0, usWinAscent=ASC, usWinDescent=-DESC, sCapHeight=700, sxHeight=500)
    fb.setupPost()
    fb.font.flavor = 'woff2'
    fb.save(out)
    return len(cmap)


if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    fonts = os.path.join(here, '..', 'pixel-town', 'fonts')
    print(build(os.path.join(fonts, 'town-blocks.woff2')), 'characters')
    build(os.path.join(fonts, 'town-blocks-bold.woff2'), bold=True)
