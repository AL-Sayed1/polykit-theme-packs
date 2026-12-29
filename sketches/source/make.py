from art import *
import random
out={}
# ---------- 1. Sticker sheet ----------
def stick(inner,x,y,s=1,r=0): return f'<g transform="translate({x} {y}) rotate({r}) scale({s})" filter="url(#die)">{inner}</g>'
def die(edge,sh): return f'''<filter id="die" x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius="5.5" result="f"/><feGaussianBlur in="f" stdDeviation="1.6" result="b"/><feComponentTransfer in="b" result="e"><feFuncA type="linear" slope="9" intercept="-3.6"/></feComponentTransfer><feFlood flood-color="{edge}"/><feComposite in2="e" operator="in" result="w"/><feDropShadow in="w" dx="0" dy="3" stdDeviation="3" flood-color="#1B0F40" flood-opacity="{sh}" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'''
holo='<linearGradient id="holo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB8E0"/><stop offset=".25" stop-color="#FFE9A8"/><stop offset=".5" stop-color="#B6F3DA"/><stop offset=".75" stop-color="#AFD4FF"/><stop offset="1" stop-color="#D9B8FF"/></linearGradient>'
boba='''<path d="M8 28h58l-8 72q-1 8-9 8H25q-8 0-9-8z" fill="#F7D9BF"/><path d="M10 46h54l-6 54q-1 8-9 8H25q-8 0-9-8z" fill="#D99A6C"/><rect x="2" y="18" width="70" height="13" rx="6.5" fill="#FF7FB0"/><path d="M42 20L54-14" stroke="#5B8CFF" stroke-width="9" stroke-linecap="round"/><g fill="#4A2B22"><circle cx="26" cy="96" r="6"/><circle cx="40" cy="99" r="6"/><circle cx="52" cy="92" r="6"/><circle cx="33" cy="84" r="6"/><circle cx="46" cy="80" r="6"/></g><g fill="#4A2B22"><circle cx="29" cy="58" r="3.4"/><circle cx="47" cy="58" r="3.4"/><path d="M33 64q5 5 10 0" fill="none" stroke="#4A2B22" stroke-width="3" stroke-linecap="round"/></g>'''
smile=f'<path d="{star(40,42,42,.56)}" fill="#FFD23F" stroke="#FFD23F" stroke-width="10" stroke-linejoin="round"/><circle cx="31" cy="40" r="4" fill="#5A3A00"/><circle cx="50" cy="40" r="4" fill="#5A3A00"/><path d="M33 49q8 8 15 0" fill="none" stroke="#5A3A00" stroke-width="4" stroke-linecap="round"/>'
def bubble(t1,t2,c,ink): return f'<path d="M10 0h112q12 0 12 12v34q0 12-12 12H52L34 74l2-16H10Q-2 58-2 46V12Q-2 0 10 0z" fill="{c}"/><text x="66" y="25" text-anchor="middle" font-family="G" font-weight="800" font-size="19" fill="{ink}">{t1}</text><text x="66" y="46" text-anchor="middle" font-family="G" font-weight="800" font-size="19" fill="{ink}">{t2}</text>'
cactus='<path d="M22 40V16q0-14 13-14t13 14v52H22z" fill="#3FB984"/><path d="M22 48H12q-8 0-8-8v-8M48 40h8q8 0 8-8v-7" fill="none" stroke="#3FB984" stroke-width="10" stroke-linecap="round"/><path d="M14 66h42l-5 28H19z" fill="#F2784B"/><path d="M35 14v8M29 32v7M41 44v7" stroke="#CFF5E2" stroke-width="3" stroke-linecap="round"/><circle cx="36" cy="1" r="6" fill="#FF7FB0"/>'
cloud='<path d="M20 44q-18 0-18-15t16-15q4-14 20-14 15 0 20 12 20-1 20 16t-18 16z" fill="#BFE0FF"/><path d="M27 26q4 4 8 0M46 26q4 4 8 0" fill="none" stroke="#2D4F88" stroke-width="3.4" stroke-linecap="round"/><path d="M37 34q3 3 6 0" fill="none" stroke="#2D4F88" stroke-width="3" stroke-linecap="round"/>'
aplus='<circle cx="34" cy="34" r="34" fill="#FF5C72"/><text x="33" y="48" text-anchor="middle" font-family="G" font-weight="800" font-size="40" fill="#fff">A+</text>'
for m,edge,sh in (('day','#FFFFFF',.32),('night','#F4F0FF',.6)):
    d=die(edge,sh)+holo
    out[f'stickers/side-{m}']=(300,340,svg(300,340,
      stick(cloud,24,22,1,-8)+stick(smile,196,20,.92,12)+stick(bubble('5 more','minutes','#C8F169','#26330A'),128,112,.95,5)+stick(boba,34,112,1.02,-7)
      +stick(kip(0,0,1.12,mood='sleep' if m=='night' else 'smile'),72,206,1,-4)+stick(aplus,216,232,.86,11),d))
    out[f'stickers/hero-{m}']=(420,150,svg(420,150,stick(kip(0,0,.92,mood='wow'),104,24,1,5)+stick(f'<path d="{star(24,24,24,.5,4)}" fill="url(#holo)" stroke="url(#holo)" stroke-width="5" stroke-linejoin="round"/>',262,14)+stick('<path d="M4 18q0-14 14-14h70q14 0 14 14v24q0 14-14 14H18Q4 56 4 42z" fill="#6B5BE8"/><text x="53" y="38" text-anchor="middle" font-family="G" font-weight="800" font-size="22" fill="#fff">on time!</text>',290,66,1.05,-6),d))
    out[f'stickers/holo-{m}']=(800,200,svg(800,200,'<rect width="800" height="200" fill="url(#holo)"/>'+''.join(f'<path d="M{x} -20L{x+140} 220h{w}L{x+w} -20z" fill="#fff" opacity="{o}"/>' for x,w,o in ((90,60,.28),(190,18,.35),(420,110,.2),(640,30,.32)))+('<rect width="800" height="200" fill="#2A2158" opacity=".84"/>' if m=='night' else ''),holo))
# ---------- 2. Zine: two inks, printed a little out of line ----------
def zine(m):
    day=m=='day'; blue='#1B3FA8' if day else '#8FA8FF'; pink='#FF5470'; paper='#FFF6E4' if day else '#FBEBD0'; bg='none'
    dots=f'<pattern id="dt" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="3.5" cy="3.5" r="1.9" fill="{pink}"/></pattern><pattern id="db" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx="3" cy="3" r="1.35" fill="#12245E"/></pattern><filter id="cut" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="2" dy="3" stdDeviation="1.5" flood-color="#000" flood-opacity=".35"/></filter>'
    return dots,blue,pink,paper
for m in ('day','night'):
    dots,blue,pink,paper=zine(m); ink='#12245E'
    tvo=kip(0,0,1.45,body=pink,dark=ink,screen=ink,face='#FFF6E4',ink=ink,iw=3.4,metal='#FFF6E4',mood='wow')
    side=f'''<g filter="url(#cut)" transform="rotate(-3 150 180)"><path d="M22 112L150 92l128 14 6 96-10 92-120 12-128-6-8-104z" fill="{paper}"/></g>
<g transform="rotate(-3 150 180)"><circle cx="196" cy="168" r="70" fill="url(#dt)"/><g transform="translate(70 134)">{tvo}</g>
<path d="{star(56,140,17,.42,8)}" fill="{pink}"/><path d="{star(252,262,14,.42,8)}" fill="{ink}"/></g>
<g filter="url(#cut)" transform="rotate(4 210 70)"><path d="M118 46l150-8 4 40-152 6z" fill="{pink}"/></g><text transform="rotate(1 195 70)" x="195" y="71" text-anchor="middle" font-family="B" font-size="23" fill="#FFF6E4">READ THIS!</text>
<g filter="url(#cut)" transform="rotate(-6 80 322)"><path d="M18 304l128-6 5 30-131 7z" fill="{ink if m=='day' else '#FFF6E4'}"/></g><text transform="rotate(-8 84 322)" x="84" y="324" text-anchor="middle" font-family="B" font-size="16" fill="{'#FFF6E4' if m=='day' else ink}">ISSUE No. 12</text>'''
    out[f'zine/side-{m}']=(300,350,svg(300,350,side,dots))
    hero=f'''<circle cx="150" cy="78" r="62" fill="url(#dt)"/><g transform="translate(60 30)"><g fill="{pink}" transform="translate(5 5)"><path d="M10 44l22-6L120 4v88L32 60l-22-6z"/></g><g fill="none" stroke="{ink if m=='day' else '#FFF6E4'}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M10 40l22-6L120 0v88L32 56l-22-6z"/><path d="M36 58l8 32h16l-7-26"/><path d="M136 26l22-12M140 44h26M136 62l22 12"/></g></g>
<g transform="translate(248 18) rotate(5)" filter="url(#cut)"><path d="M0 4l118-6 4 100-120 6z" fill="{paper}"/></g><g transform="translate(262 28) rotate(5)">{kip(0,0,.76,body=pink,dark=ink,screen=ink,face='#FFF6E4',ink=ink,iw=4,metal='#FFF6E4')}</g>'''
    out[f'zine/hero-{m}']=(400,150,svg(400,150,hero,dots))
# ---------- 3. Cut paper: layered sheets with a shadow under each ----------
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
    out[f'cutpaper/side-{m}']=(300,340,svg(300,340,side,sh(c['o'])))
    # Up next: a wide scene, a bus on its way
    sky=('#FFD9B0' if m=='day' else '#2B2F6B')
    bus=f'<g transform="translate(656 88)" filter="url(#p)"><path d="M0 0q0-12 12-12h104q16 0 18 16l4 34H0z" fill="#EE6352"/><path d="M10-2h22v18H10zM40-2h22v18H40zM70-2h22v18H70zM100-2h14q8 0 10 18h-24z" fill="{"#FFF3DC" if m=="day" else "#FFD36B"}"/><path d="M0 24h138" stroke="#FFC83D" stroke-width="5"/><circle cx="30" cy="38" r="12" fill="#2B2340"/><circle cx="106" cy="38" r="12" fill="#2B2340"/><circle cx="30" cy="38" r="5" fill="#FFF3DC"/><circle cx="106" cy="38" r="5" fill="#FFF3DC"/></g>'
    hero=f'<rect width="1220" height="190" fill="{sky}"/>'+(f'<circle cx="628" cy="84" r="40" fill="#FF8A5B" filter="url(#p)"/>' if m=='day' else f'<circle cx="622" cy="56" r="27" fill="#FFE9A8" filter="url(#p)"/>')+f'<g>{cl(520,24,.9)}{cl(744,16,.75)}</g>'+L('M-10 150Q200 128 420 140T800 96 1230 120V210H-10z',h[0] if m=='night' else '#F7B267')+house(850,100,.76,c['wall'],c['roof'],c['win'])+tree(560,140,.6,h[1],h[1],c['t'])+tree(820,118,.6,h[1],h[1],c['t'])+L('M-10 166Q240 150 480 146T860 132 1230 146V210H-10z',h[1])+bus+L('M-10 180Q300 166 600 160T1230 164V210H-10z',h[2])
    out[f'cutpaper/hero-{m}']=(1220,190,svg(1220,190,hero,sh(c['o'])))
import os
F='/home/claude/fonts/node_modules/'
css=f"@font-face{{font-family:G;font-weight:100 900;src:url('file://{F}@fontsource-variable/grandstander/files/grandstander-latin-wght-normal.woff2')}}@font-face{{font-family:B;src:url('file://{F}@fontsource/bowlby-one/files/bowlby-one-latin-400-normal.woff2')}}"
os.makedirs('o',exist_ok=True); L2=[]
for k,(w,h,s) in out.items():
    n=k.replace('/','_'); open(f'o/{n}.html','w').write(f'<!doctype html><style>{css}*{{margin:0}}body{{background:transparent;overflow:hidden}}svg{{display:block}}</style>{s}'); L2.append(f'{n} {w} {h}')
open('o/list','w').write('\n'.join(L2)+'\n')
