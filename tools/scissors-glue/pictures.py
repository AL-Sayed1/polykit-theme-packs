# Draws Scissors & Glue's pictures as cut paper: python3 tools/scissors-glue/pictures.py -> scissors-glue/images and logo.png.
# Each is an SVG that Electron turns into a picture: set ELECTRON to its program (PolyKit's own copy will do). Needs Pillow.
import math
import os
import shutil
import subprocess
import tempfile
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
PACK = os.path.join(HERE, '..', '..', 'scissors-glue')
out = {}


def star(cx,cy,r,q=.48,n=5,rot=-90,rnd=0):
    p=[]
    for i in range(n*2):
        R=r if i%2==0 else r*q; a=math.radians(rot+i*180/n); p.append((cx+R*math.cos(a),cy+R*math.sin(a)))
    return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+'Z'


def kip(x,y,s=1,r=0,body='#F0693F',dark='#C94B27',screen='#33241F',face='#FFE9B8',ink='none',iw=0,metal='#F6C04A',mood='smile'):
    """Kip, the little TV, about 120 wide and 118 high, from his top left."""
    st=f'stroke="{ink}" stroke-width="{iw}" stroke-linejoin="round" stroke-linecap="round"' if iw else ''
    ant=ink if iw else dark
    f={'smile':'<path d="M42 72q9 9 18 0" fill="none" stroke="{0}" stroke-width="4.5" stroke-linecap="round"/><circle cx="37" cy="60" r="4.6" fill="{0}"/><circle cx="65" cy="60" r="4.6" fill="{0}"/>',
       'sleep':'<path d="M31 62q6 6 12 0M59 62q6 6 12 0M47 74q4 3 8 0" fill="none" stroke="{0}" stroke-width="4.2" stroke-linecap="round"/>',
       'wow':'<path d="{1}" fill="{0}"/><path d="{2}" fill="{0}"/><path d="M43 72q8 13 16 0z" fill="{0}"/>'}[mood].replace('{0}',face).replace('{1}',star(36,59,8)).replace('{2}',star(66,59,8))
    return f'''<g transform="translate({x} {y}) scale({s}) rotate({r} 60 60)">
<path d="M48 32L34 8M72 32L88 6" fill="none" stroke="{ant}" stroke-width="5" stroke-linecap="round"/><circle cx="33" cy="7" r="6.5" fill="{metal}" {st}/><circle cx="89" cy="6" r="6.5" fill="{metal}" {st}/>
<path d="M28 100l-5 12M92 100l5 12" stroke="{ant}" stroke-width="7" stroke-linecap="round"/>
<rect x="6" y="28" width="108" height="76" rx="19" fill="{body}" {st}/><rect x="17" y="38" width="68" height="56" rx="13" fill="{screen}" {st}/>{f}
<circle cx="99" cy="50" r="6.5" fill="{metal}" {st}/><path d="M93 68h12M93 76h12M93 84h12" stroke="{ant}" stroke-width="3.6" stroke-linecap="round"/></g>'''


def svg(w, h, body, defs=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs>{defs}</defs>{body}</svg>'


# Every sheet has a small shadow: `p` falls below it, `u` falls on what is behind its upper edge.
sh=lambda o:f'<filter id="p" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2.5" stdDeviation="3" flood-color="#1A1030" flood-opacity="{o}"/></filter><filter id="u" x="-20%" y="-30%" width="140%" height="160%"><feDropShadow dx="0" dy="-2" stdDeviation="4" flood-color="#1A1030" flood-opacity="{o}"/></filter>'
def L(d,c,f='u'): return f'<path d="{d}" fill="{c}" filter="url(#{f})"/>'
def tree(x,y,s,c1,c2,t): return f'<g transform="translate({x} {y}) scale({s})" filter="url(#p)"><path d="M-4 0h8v-26h-8z" fill="{t}"/><path d="M-26-20q26 9 52 0L6-56h-12z" fill="{c1}"/><path d="M-20-44q20 8 40 0L0-86z" fill="{c2}"/></g>'
def house(x,y,s,w,r,win): return f'<g transform="translate({x} {y}) scale({s})" filter="url(#p)"><path d="M0 0v-36h54V0z" fill="{w}"/><path d="M-7-34L27-62 61-34z" fill="{r}"/><path d="M9-26h13v13H9zM33-26h13v13H33z" fill="{win}"/></g>'
P={'day':dict(sun='#FFC83D',ray='#FF9E2C',cl='#FFFFFF',h=['#A9D8B8','#6FBF8E','#3E9C74','#22785A'],wall='#FFF3DC',roof='#EE6352',win='#7FC4DD',t='#7B4B32',o=.28,bird='#2E4A62'),
   'night':dict(sun='#FFE9A8',ray='#4B4C8F',cl='#4A5196',h=['#3E4C92','#2F3D7C','#243066','#1A234F'],wall='#5A5AA0',roof='#8C4F86',win='#FFD36B',t='#131A3C',o=.5,bird='#FFE9A8')}
for m,c in P.items():
    ra=''.join(f'<path d="M212 66l-7-50h14z" transform="rotate({a} 212 66)" fill="{c["ray"]}"/>' for a in range(0,360,30)) if m=='day' else ''
    sun=f'<g filter="url(#p)">{ra}</g><circle cx="212" cy="66" r="32" fill="{c["sun"]}" filter="url(#p)"/>'
    if m=='night':
        sun=f'<path d="M224 30a38 38 0 1 0 16 56 32 32 0 0 1-16-56z" fill="{c["sun"]}" filter="url(#p)"/>'+''.join(f'<path d="M{x} 0V{y-9}" stroke="#8C93C8" stroke-width="1.2"/><path d="{star(x,y,10,.5)}" fill="#FFD36B" stroke="#FFD36B" stroke-width="3" stroke-linejoin="round" filter="url(#p)"/>' for x,y in ((40,44),(84,82),(140,34)))
    cl=lambda x,y,s:f'<path transform="translate({x} {y}) scale({s})" d="M14 34Q0 34 0 23t13-11Q17 0 31 0q13 0 17 10 18-1 18 13T52 34z" fill="{c["cl"]}" filter="url(#p)"/>'
    h=c['h']
    side=sun+(cl(26,44,1.05)+cl(108,96,.8) if m=='day' else cl(150,104,.9))+L('M-10 196Q60 150 130 184T310 158V360H-10z',h[0])+house(196,186,.8,c['wall'],c['roof'],c['win'])+L('M-10 226Q70 182 160 216T310 200V360H-10z',h[1])+tree(48,216,.95,h[2],h[2],c['t'])+tree(96,222,.7,h[2],h[2],c['t'])+L('M-10 270Q100 226 190 258T310 246V360H-10z',h[2])+f'<g filter="url(#p)">{kip(150,196,.72,mood="smile" if m=="day" else "sleep")}</g>'+L('M-10 304Q80 270 170 296T310 290V360H-10z',h[3])
    out[f'side-{m}']=(300,340,svg(300, 340, side,sh(c['o'])))
    # Up next: a wide scene, a bus on its way
    bus=f'<g transform="translate(146 96)" filter="url(#p)"><path d="M0 0q0-12 12-12h104q16 0 18 16l4 34H0z" fill="#EE6352"/><path d="M10-2h22v18H10zM40-2h22v18H40zM70-2h22v18H70zM100-2h14q8 0 10 18h-24z" fill="{"#FFF3DC" if m=="day" else "#FFD36B"}"/><path d="M0 24h138" stroke="#FFC83D" stroke-width="5"/><circle cx="30" cy="38" r="12" fill="#2B2340"/><circle cx="106" cy="38" r="12" fill="#2B2340"/><circle cx="30" cy="38" r="5" fill="#FFF3DC"/><circle cx="106" cy="38" r="5" fill="#FFF3DC"/></g>'
    # What stands on the hills, without a sky, so that it keeps its size on a card of any width.
    ball = f'<circle cx="118" cy="84" r="40" fill="#FF8A5B" filter="url(#p)"/>' if m == 'day' else f'<circle cx="112" cy="56" r="27" fill="#FFE9A8" filter="url(#p)"/>'
    out[f'things-{m}'] = (460, 190, svg(460, 190, ball + cl(10, 22, .9) + cl(234, 14, .75) + house(340, 112, .76, c['wall'], c['roof'], c['win']) + tree(50, 152, .6, h[1], h[1], c['t']) + tree(312, 122, .6, h[1], h[1], c['t']) + bus, sh(c['o'])))
    # The hills themselves. They stay low, so that the words stand on the sky.
    out[f'hills-{m}'] = (1220, 190, svg(1220, 190, L('M-10 158Q200 148 420 147T800 108 1230 134V210H-10z', h[0] if m == 'night' else '#F7B267') + L('M-10 172Q240 162 480 157T860 152 1230 162V210H-10z', h[1]) + L('M-10 184Q300 177 600 173T1230 178V210H-10z', h[2]), sh(c['o'])))
    # Bunting across the top of Today.
    flags = ['#EE6352', '#FFC83D', '#3E9C74', '#5AA9D6', '#B06FC4'] if m == 'day' else ['#B4584F', '#C99B45', '#4C8068', '#53749E', '#80619B']
    rope = lambda t: (14 + 432 * t, 10 + 50 * 4 * t * (1 - t) - 8 * t)
    pts = ' '.join('%.1f %.1f' % rope(k / 40) for k in range(41))
    bits = ''
    for k in range(9):
        (x1, y1), (x2, y2) = rope(.035 + k * .106), rope(.035 + k * .106 + .082)
        bits += f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}L{(x1 + x2) / 2 - (y2 - y1) * .5:.1f} {(y1 + y2) / 2 + 38:.1f}z" fill="{flags[k % 5]}" filter="url(#p)"/>'
    out[f'bunting-{m}'] = (460, 112, svg(460, 112, bits + f'<polyline points="{pts}" fill="none" stroke="{"#8A6A4A" if m == "day" else "#6E6C90"}" stroke-width="2"/>', sh(c['o'])))

# ---- the logo: his corner of the landscape, glued on a card ----
c = P['day']
out['logo'] = (256, 256, svg(256, 256, f'''<rect width="256" height="256" rx="56" fill="#BFE3EE"/><clipPath id="r"><rect width="256" height="256" rx="56"/></clipPath><g clip-path="url(#r)">
<circle cx="196" cy="64" r="30" fill="#FFC83D" filter="url(#p)"/><path transform="translate(26 40) scale(1.25)" d="M14 34Q0 34 0 23t13-11Q17 0 31 0q13 0 17 10 18-1 18 13T52 34z" fill="#fff" filter="url(#p)"/>
{L('M-10 150Q70 110 150 146T276 124V270H-10z', c['h'][0])}{L('M-10 184Q80 146 170 180T276 164V270H-10z', c['h'][1])}<g filter="url(#p)">{kip(62, 88, 1.12)}</g>{L('M-10 226Q90 196 180 218T276 210V270H-10z', c['h'][3])}</g>''', sh(.3)))

electron = os.environ.get('ELECTRON', 'electron')
tmp = tempfile.mkdtemp()
try:
    for name, (w, h, picture) in out.items():
        page = os.path.join(tmp, name + '.html')
        with open(page, 'w') as f:
            f.write(f'<!doctype html><style>*{{margin:0}}body{{background:transparent;overflow:hidden}}svg{{display:block}}</style>{picture}')
        png = os.path.join(tmp, name + '.png')
        subprocess.run([electron, '--no-sandbox', os.path.join(HERE, 'render.js'), page, png, str(w), str(h), '1' if name == 'logo' else '2'], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)
        image = Image.open(png)
        if name == 'logo':
            image.convert('RGBA').save(os.path.join(PACK, 'logo.png'))
        else:
            image.save(os.path.join(PACK, 'images', name + '.webp'), quality=90, method=6)
finally:
    shutil.rmtree(tmp)
