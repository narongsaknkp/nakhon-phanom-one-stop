# Generates ORIGINAL vector placeholder artwork (no third-party imagery). Output: public/images/placeholders/*.svg
import os
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'images', 'placeholders')
os.makedirs(OUT, exist_ok=True)
NAVY, MEK, GOLD, IVORY = '#0B1F3A', '#1F6FA8', '#C9A24B', '#FAF7F0'

def svg(w, h, body, sky_top='#0B1F3A', sky_bot='#1B4F7A'):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice" role="img">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky_top}"/><stop offset="1" stop-color="{sky_bot}"/></linearGradient></defs>
<rect width="{w}" height="{h}" fill="url(#s)"/>
{body}
</svg>'''

def river(w, h, y):
    lines = ''.join(f'<path d="M0 {y+22+i*26} H{w}" stroke="{GOLD}" stroke-opacity="{0.28-i*0.04:.2f}" stroke-width="1.2"/>' for i in range(5))
    return f'<rect y="{y}" width="{w}" height="{h-y}" fill="#0E2A4A"/><path d="M0 {y} H{w}" stroke="{GOLD}" stroke-opacity=".55" stroke-width="1.5"/>{lines}'

def sun(cx, cy, r=46):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{GOLD}" fill-opacity=".9"/><circle cx="{cx}" cy="{cy}" r="{r*2.1}" fill="{GOLD}" fill-opacity=".10"/>'

def hills(w, y):
    return f'<path d="M0 {y} L{w*.12} {y-70} L{w*.24} {y-20} L{w*.38} {y-95} L{w*.52} {y-30} L{w*.7} {y-80} L{w*.86} {y-25} L{w} {y-60} V{y+4} H0Z" fill="#12335A" fill-opacity=".9"/>'

def stupa(cx, base, s=1):
    # abstract tiered spire silhouette
    p = f'M{cx-120*s} {base} V{base-60*s} H{cx-90*s} V{base-120*s} H{cx-60*s} V{base-190*s} Q{cx-40*s} {base-260*s} {cx-10*s} {base-380*s} L{cx} {base-470*s} L{cx+10*s} {base-380*s} Q{cx+40*s} {base-260*s} {cx+60*s} {base-190*s} V{base-120*s} H{cx+90*s} V{base-60*s} H{cx+120*s} V{base}Z'
    return f'<path d="{p}" fill="{IVORY}" fill-opacity=".92"/><path d="M{cx-60*s} {base-190*s} H{cx+60*s} M{cx-90*s} {base-120*s} H{cx+90*s}" stroke="{GOLD}" stroke-width="3"/>'

def clock(cx, base, s=1):
    return (f'<rect x="{cx-45*s}" y="{base-420*s}" width="{90*s}" height="{420*s}" fill="{IVORY}" fill-opacity=".9"/>'
            f'<path d="M{cx-60*s} {base-420*s} L{cx} {base-480*s} L{cx+60*s} {base-420*s}Z" fill="{GOLD}"/>'
            f'<circle cx="{cx}" cy="{base-350*s}" r="{30*s}" fill="{NAVY}" stroke="{GOLD}" stroke-width="3"/>'
            f'<path d="M{cx} {base-350*s} V{base-372*s} M{cx} {base-350*s} L{cx+14*s} {base-342*s}" stroke="{IVORY}" stroke-width="3"/>'
            f'<rect x="{cx-14*s}" y="{base-280*s}" width="{28*s}" height="{120*s}" fill="{NAVY}" fill-opacity=".45"/>'
            f'<rect x="{cx-150*s}" y="{base-70*s}" width="{300*s}" height="{70*s}" fill="{IVORY}" fill-opacity=".55"/>')

def church(cx, base, s=1):
    out = ''
    for dx in (-110, 110):
        x = cx + dx*s
        out += (f'<rect x="{x-38*s}" y="{base-330*s}" width="{76*s}" height="{330*s}" fill="{IVORY}" fill-opacity=".9"/>'
                f'<path d="M{x-48*s} {base-330*s} L{x} {base-420*s} L{x+48*s} {base-330*s}Z" fill="{GOLD}"/>'
                f'<rect x="{x-9*s}" y="{base-270*s}" width="{18*s}" height="{70*s}" rx="{9*s}" fill="{NAVY}" fill-opacity=".5"/>')
    out += f'<rect x="{cx-110*s}" y="{base-170*s}" width="{220*s}" height="{170*s}" fill="{IVORY}" fill-opacity=".75"/><path d="M{cx-110*s} {base-170*s} Q{cx} {base-250*s} {cx+110*s} {base-170*s}" fill="none" stroke="{GOLD}" stroke-width="3"/>'
    return out

def bridge(w, y, px=(0.30,0.74), x0=-40):
    deck = f'<rect x="0" y="{y}" width="{w}" height="12" fill="{IVORY}" fill-opacity=".85"/>'
    arches = ''.join(f'<path d="M{x} {y} Q{x+90} {y-110} {x+180} {y}" fill="none" stroke="{IVORY}" stroke-opacity=".8" stroke-width="5"/>' for x in range(x0, w, 180))
    piers = ''.join(f'<rect x="{x+86}" y="{y+12}" width="8" height="70" fill="{IVORY}" fill-opacity=".5"/>' for x in range(x0, w, 180))
    def pylon(x):
        return (f'<rect x="{x-24}" y="{y-250}" width="48" height="250" fill="{GOLD}" fill-opacity=".95"/>'
                f'<path d="M{x-34} {y-250} L{x} {y-340} L{x+34} {y-250}Z" fill="{GOLD}"/>')
    return deck + arches + piers + pylon(w*px[0]) + pylon(w*px[1])

def naga(cx, base, s=1):
    out = f'<rect x="{cx-70*s}" y="{base-70*s}" width="{140*s}" height="{70*s}" fill="{IVORY}" fill-opacity=".6"/>'
    for i, dx in enumerate((-60, -30, 0, 30, 60)):
        h = 250 - abs(dx)*1.6
        out += f'<path d="M{cx+dx*s} {base-70*s} Q{cx+dx*s-26*s} {base-70*s-h*s*.6} {cx+dx*s} {base-70*s-h*s} Q{cx+dx*s+26*s} {base-70*s-h*s*.6} {cx+dx*s} {base-70*s}Z" fill="{GOLD}" fill-opacity="{0.95-i*0.0}"/>'
    return out

def scene(name, w, h, parts, sun_pos=None):
    body = ''
    horizon = int(h*0.72)
    if sun_pos: body += sun(*sun_pos)
    body += hills(w, horizon)
    body += river(w, h, horizon)
    body += parts(w, h, horizon)
    open(os.path.join(OUT, name), 'w', encoding='utf-8').write(svg(w, h, body))

# --- hero ---
scene('hero-desktop.svg', 1920, 1080, lambda w,h,y: bridge(w, y-8, px=(0.70,0.90), x0=int(1920*0.45)), sun_pos=(1500, 520))
scene('hero-mobile.svg', 900, 1200, lambda w,h,y: bridge(w, y-8, px=(0.66,0.9), x0=int(900*0.4)), sun_pos=(640, 470))
# --- generic card artwork (3:2) ---
W, H = 1600, 1067
scene('ph-stupa.svg', W, H, lambda w,h,y: stupa(w/2, y, 1.0), sun_pos=(1250, 330))
scene('ph-clock-tower.svg', W, H, lambda w,h,y: clock(w/2, y, 1.0), sun_pos=(300, 300))
scene('ph-church.svg', W, H, lambda w,h,y: church(w/2, y, 1.0), sun_pos=(1250, 330))
scene('ph-bridge.svg', W, H, lambda w,h,y: bridge(w, y-8), sun_pos=(1200, 420))
scene('ph-riverfront.svg', W, H, lambda w,h,y: naga(w*0.62, y+10, 1.1), sun_pos=(380, 400))
scene('ph-landscape.svg', W, H, lambda w,h,y: '', sun_pos=(1100, 420))
print('ok', sorted(os.listdir(OUT)))
