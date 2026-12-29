import math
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
def svg(w,h,body,defs=''): return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}"><defs>{defs}</defs>{body}</svg>'
