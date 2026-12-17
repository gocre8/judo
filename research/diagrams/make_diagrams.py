"""Draw simple top-down move diagrams as SVG.

Run:  python3 research/diagrams/make_diagrams.py
Out:  public/diagrams/<pose>.svg  and  research/diagrams/sheet.html (contact sheet)

Orange = you (the person doing the move). Blue = partner.
Hidden outlines of the lower body are redrawn dashed on top, so both people stay readable.
Coordinates are hand-placed on a 400 x 420 canvas, top-down view.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "diagrams"
SHEET = Path(__file__).resolve().parent / "sheet.html"

COL = {
    "you": {"fill": "#F5C4B3", "line": "#993C1D", "limb": "#D85A30"},
    "partner": {"fill": "#B5D4F4", "line": "#185FA5", "limb": "#378ADD"},
}
LIMBS = {
    "larm": ("ls", "le", "lw"), "rarm": ("rs", "re", "rw"),
    "lleg": ("lh", "lk", "lf"), "rleg": ("rh", "rk", "rf"),
}


def body(**j):
    return j


def supine(dx=0, dy=0, **over):
    """Person on their back, head up the page."""
    j = dict(head=(200, 95), ls=(178, 125), rs=(222, 125), lh=(185, 215), rh=(215, 215),
             le=(150, 170), re=(250, 170), lw=(150, 220), rw=(250, 220),
             lk=(180, 290), rk=(220, 290), lf=(178, 360), rf=(222, 360))
    j = {k: (x + dx, y + dy) for k, (x, y) in j.items()}
    j.update(over)
    return j


def path(pts):
    return "M" + " L".join(f"{x:.0f} {y:.0f}" for x, y in pts)


def draw_fig(j, role, limbs=None, skip=()):
    c = COL[role]
    out = []
    for name in (limbs or LIMBS):
        if name in skip:
            continue
        out.append(f'<path d="{path([j[k] for k in LIMBS[name]])}" stroke="{c["limb"]}" '
                   'stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    if limbs is None:
        torso = [j["ls"], j["rs"], j["rh"], j["lh"]]
        out.append(f'<path d="{path(torso)} Z" fill="{c["line"]}" stroke="{c["line"]}" '
                   'stroke-width="25" stroke-linejoin="round"/>')
        out.append(f'<path d="{path(torso)} Z" fill="{c["fill"]}" stroke="{c["fill"]}" '
                   'stroke-width="22" stroke-linejoin="round"/>')
        hx, hy = j["head"]
        out.append(f'<circle cx="{hx}" cy="{hy}" r="18" fill="{c["fill"]}" stroke="{c["line"]}" stroke-width="1.5"/>')
    return out


def ghost(j, role):
    """Dashed outline of a body that is partly hidden underneath."""
    c = COL[role]
    out = []
    for name, keys in LIMBS.items():
        out.append(f'<path d="{path([j[k] for k in keys])}" stroke="{c["line"]}" stroke-width="1.4" '
                   'stroke-dasharray="4 4" fill="none" stroke-linecap="round" opacity="0.8"/>')
    torso = [j["ls"], j["rs"], j["rh"], j["lh"]]
    out.append(f'<path d="{path(torso)} Z" fill="none" stroke="{c["line"]}" stroke-width="1.4" '
               'stroke-dasharray="4 4" opacity="0.8"/>')
    hx, hy = j["head"]
    out.append(f'<circle cx="{hx}" cy="{hy}" r="18" fill="none" stroke="{c["line"]}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.8"/>')
    return out


def arrow(pts, color="#2C2C2C"):
    (x1, y1), (x2, y2) = pts[-2], pts[-1]
    import math
    a = math.atan2(y2 - y1, x2 - x1)
    h = [(x2 - 12 * math.cos(a - 0.45), y2 - 12 * math.sin(a - 0.45)),
         (x2, y2), (x2 - 12 * math.cos(a + 0.45), y2 - 12 * math.sin(a + 0.45))]
    return [f'<path d="{path(pts)}" stroke="{color}" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="7 5"/>',
            f'<path d="{path(h)}" stroke="{color}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>']


def target(x, y):
    return [f'<circle cx="{x}" cy="{y}" r="24" fill="none" stroke="#A32D2D" stroke-width="3"/>']


def svg(title, note, layers):
    body_svg = "\n".join(layers)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 470" role="img" aria-label="{title}">
<rect width="400" height="470" fill="#FBF8F2"/>
<rect x="14" y="44" width="372" height="366" rx="10" fill="#EFE7D6"/>
<text x="20" y="30" font-family="Helvetica, Arial, sans-serif" font-size="18" font-weight="bold" fill="#2C2C2C">{title}</text>
{body_svg}
<text x="20" y="432" font-family="Helvetica, Arial, sans-serif" font-size="13" fill="#444">{note}</text>
<circle cx="26" cy="453" r="6" fill="{COL['you']['fill']}" stroke="{COL['you']['line']}"/>
<text x="38" y="457" font-family="Helvetica, Arial, sans-serif" font-size="12" fill="#444">You</text>
<circle cx="86" cy="453" r="6" fill="{COL['partner']['fill']}" stroke="{COL['partner']['line']}"/>
<text x="98" y="457" font-family="Helvetica, Arial, sans-serif" font-size="12" fill="#444">Partner</text>
<text x="380" y="457" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="11" fill="#777">Top-down view · dashed = underneath</text>
</svg>'''


# ---------------------------------------------------------------- poses
# ---------------------------------------------------------------- poses
# A pose is two bodies: "low" (on the mat) and "high" (on top), plus a layering style.
# Each move picks a pose, says who is "you", and can move single joints.

def P_side_control():
    low = supine()
    high = body(head=(150, 152), ls=(192, 128), rs=(192, 178), lh=(285, 136), rh=(285, 170),
                le=(178, 92), lw=(210, 74), re=(212, 205), rw=(236, 222),
                lk=(330, 178), lf=(350, 250), rk=(250, 238), rf=(300, 272))
    return low, high, "ghost"


def P_mount():
    low = supine()
    high = body(head=(200, 160), ls=(176, 168), rs=(224, 168), lh=(183, 210), rh=(217, 210),
                le=(158, 140), lw=(184, 124), re=(242, 140), rw=(216, 124),
                lk=(140, 222), lf=(170, 262), rk=(260, 222), rf=(230, 262))
    return low, high, "ghost"


def P_closed_guard():
    low = supine(dy=-30, lk=(140, 265), rk=(260, 265), lf=(222, 318), rf=(178, 318))
    high = body(head=(200, 222), ls=(176, 240), rs=(224, 240), lh=(183, 292), rh=(217, 292),
                le=(165, 205), lw=(180, 175), re=(235, 205), rw=(220, 175),
                lk=(172, 340), lf=(178, 395), rk=(228, 340), rf=(222, 395))
    return low, high, "legs-over"


def P_half_guard():
    low = supine(dy=-20, lk=(150, 275), lf=(212, 318), rk=(238, 300), rf=(205, 335))
    high = body(head=(226, 118), ls=(200, 140), rs=(248, 140), lh=(208, 232), rh=(242, 232),
                le=(168, 160), lw=(150, 200), re=(272, 180), rw=(262, 218),
                lk=(202, 300), lf=(196, 372), rk=(282, 290), rf=(286, 360))
    return low, high, "legs-over"


def P_knee_on_belly():
    low = supine()
    high = body(head=(262, 146), ls=(246, 160), rs=(280, 160), lh=(248, 196), rh=(280, 196),
                le=(228, 148), lw=(200, 130), re=(266, 222), rw=(228, 230),
                lk=(196, 196), lf=(244, 230), rk=(320, 244), rf=(306, 304))
    return low, high, "ghost"


def P_north_south():
    low = supine(dy=55, lk=(180, 330), rk=(220, 330), lf=(178, 392), rf=(222, 392))
    high = body(head=(200, 258), ls=(176, 222), rs=(224, 222), lh=(184, 132), rh=(216, 132),
                le=(150, 196), lw=(166, 246), re=(250, 196), rw=(234, 246),
                lk=(168, 92), lf=(150, 60), rk=(232, 92), rf=(250, 60))
    return low, high, "ghost"


def P_turtle():
    low = body(head=(200, 140), ls=(180, 165), rs=(220, 165), lh=(184, 255), rh=(216, 255),
               le=(176, 200), lw=(186, 160), re=(224, 200), rw=(214, 160),
               lk=(182, 240), lf=(188, 310), rk=(218, 240), rf=(212, 310))
    high = body(head=(170, 212), ls=(205, 194), rs=(205, 232), lh=(292, 196), rh=(292, 232),
                le=(186, 170), lw=(214, 150), re=(232, 262), rw=(206, 268),
                lk=(330, 160), lf=(340, 230), rk=(320, 280), rf=(350, 320))
    return low, high, "ghost"


def P_back():
    low = body(head=(200, 175), ls=(176, 198), rs=(224, 198), lh=(184, 262), rh=(216, 262),
               le=(160, 240), lw=(176, 280), re=(240, 240), rw=(224, 280),
               lk=(168, 320), lf=(176, 378), rk=(232, 320), rf=(224, 378))
    high = body(head=(222, 128), ls=(172, 158), rs=(228, 158), lh=(180, 232), rh=(220, 232),
                le=(156, 214), lw=(208, 224), re=(232, 196), rw=(182, 212),
                lk=(136, 288), lf=(176, 300), rk=(264, 288), rf=(224, 300))
    return low, high, "behind"


def P_kesa():
    low = supine(re=(250, 150), rw=(282, 166))
    high = body(head=(186, 118), ls=(196, 155), rs=(224, 121), lh=(264, 204), rh=(286, 176),
                le=(168, 108), lw=(184, 72), re=(254, 128), rw=(278, 160),
                lk=(238, 268), lf=(200, 292), rk=(336, 172), rf=(362, 128))
    return low, high, "ghost"


def P_juji():
    low = supine(dx=-10, re=(270, 150), rw=(300, 152))
    high = body(head=(352, 150), ls=(330, 136), rs=(330, 168), lh=(222, 136), rh=(222, 168),
                le=(312, 118), lw=(294, 146), re=(312, 186), rw=(294, 160),
                lk=(176, 70), lf=(128, 82), rk=(176, 200), rf=(140, 214))
    return low, high, "ghost-high"   # partner is "low" but you lie on your back too


def P_triangle():
    low = supine(dy=-60, lk=(140, 200), lf=(226, 236), rk=(258, 196), rf=(232, 246))
    high = body(head=(200, 210), ls=(176, 232), rs=(224, 232), lh=(183, 300), rh=(217, 300),
                le=(190, 180), lw=(194, 150), re=(250, 262), rw=(262, 220),
                lk=(172, 348), lf=(178, 400), rk=(228, 348), rf=(222, 400))
    return low, high, "legs-over"


def P_guillotine():
    low = supine(dy=-30, lk=(140, 265), rk=(260, 265), lf=(222, 318), rf=(178, 318),
                 le=(168, 160), lw=(212, 196), re=(236, 160), rw=(208, 200))
    high = body(head=(200, 196), ls=(176, 220), rs=(224, 220), lh=(183, 292), rh=(217, 292),
                le=(160, 250), lw=(150, 220), re=(246, 250), rw=(258, 222),
                lk=(172, 340), lf=(178, 395), rk=(228, 340), rf=(222, 395))
    return low, high, "legs-arms-over"


def P_omoplata():
    low = supine(re=(250, 140), rw=(262, 178))          # partner face down, arm bent behind
    high = body(head=(342, 184), ls=(322, 152), rs=(322, 190), lh=(262, 118), rh=(262, 152),
                le=(300, 222), lw=(232, 232), re=(330, 228), rw=(240, 250),
                lk=(200, 100), lf=(150, 140), rk=(214, 160), rf=(168, 150))
    return low, high, "ghost"


def P_knee_cut():
    low = supine(lk=(160, 282), lf=(190, 344), rk=(240, 282), rf=(214, 344))
    high = body(head=(168, 168), ls=(184, 192), rs=(214, 172), lh=(248, 266), rh=(272, 240),
                le=(150, 140), lw=(176, 106), re=(244, 190), rw=(262, 210),
                lk=(196, 292), lf=(256, 334), rk=(322, 290), rf=(334, 352))
    return low, high, "ghost"


def P_leg_drag():
    low = supine(lk=(140, 262), lf=(108, 304), rk=(164, 278), rf=(126, 324))
    high = body(head=(232, 150), ls=(222, 172), rs=(256, 180), lh=(296, 244), rh=(320, 222),
                le=(200, 210), lw=(168, 258), re=(260, 140), rw=(212, 120),
                lk=(278, 300), lf=(318, 350), rk=(352, 270), rf=(362, 340))
    return low, high, "ghost"


def P_butterfly():
    low = supine(dy=-30, lk=(160, 250), lf=(182, 300), rk=(240, 250), rf=(218, 300),
                 le=(160, 170), lw=(172, 228), re=(250, 170), rw=(228, 228))
    high = body(head=(200, 232), ls=(176, 252), rs=(224, 252), lh=(183, 300), rh=(217, 300),
                le=(165, 222), lw=(180, 196), re=(235, 222), rw=(220, 196),
                lk=(160, 345), lf=(178, 398), rk=(240, 345), rf=(222, 398))
    return low, high, "legs-over"


def P_scissor():
    low = supine(dy=-30, lk=(150, 262), lf=(240, 268), rk=(262, 280), rf=(250, 345))
    high = body(head=(200, 222), ls=(176, 240), rs=(224, 240), lh=(183, 292), rh=(217, 292),
                le=(165, 205), lw=(180, 175), re=(235, 205), rw=(220, 175),
                lk=(172, 340), lf=(178, 395), rk=(228, 340), rf=(222, 395))
    return low, high, "legs-over"


def build(pose, you="high", P=None, Y=None):
    low, high, style = pose()
    roles = {"low": "you" if you == "low" else "partner", "high": "you" if you == "high" else "partner"}
    for who, over in (("low", P if roles["low"] == "partner" else Y), ("high", P if roles["high"] == "partner" else Y)):
        if over:
            (low if who == "low" else high).update(over)
    rl, rh = roles["low"], roles["high"]
    if style in ("ghost", "ghost-high"):
        layers = draw_fig(low, rl) + draw_fig(high, rh) + ghost(low, rl)
    elif style == "legs-over":
        layers = draw_fig(low, rl, skip=("lleg", "rleg")) + draw_fig(high, rh) + draw_fig(low, rl, limbs=("lleg", "rleg"))
    elif style == "legs-arms-over":
        layers = draw_fig(low, rl, skip=tuple(LIMBS)) + draw_fig(high, rh) + draw_fig(low, rl, limbs=tuple(LIMBS))
    elif style == "behind":   # high body is behind the low one (back control)
        layers = draw_fig(high, rh, skip=tuple(LIMBS)) + draw_fig(low, rl) + draw_fig(high, rh, limbs=tuple(LIMBS))
    return layers, {rl: low, rh: high}


# --------------------------------------------------------------- moves
# moveId: (pose, who is you, note, marks)
# marks: ("t", role, joint) = red target circle;  ("a", [(x,y),...]) = motion arrow
LIFT_ARM = dict(le=(160, 100), lw=(186, 70))             # partner's far arm bent up (americana / kimura)
MOVES = {
    # positions
    "side-control": (P_side_control, "high", "Chest on chest, across the body", []),
    "knee-on-belly": (P_knee_on_belly, "high", "Shin across the belly, other foot posted wide", []),
    "north-south": (P_north_south, "high", "Head to hips, chest on their chest", []),
    "kesa-gatame": (P_kesa, "high", "Hip to their side, arm around the head, their arm trapped", []),
    "yoko-shiho-gatame": (P_side_control, "high", "Side hold: one arm under the head, one between the legs",
                          [("Y", dict(re=(232, 252), rw=(202, 282)))]),
    "kata-gatame": (P_side_control, "high", "Their arm and head trapped together, head on their arm",
                    [("P", dict(le=(176, 82), lw=(214, 66))), ("t", "partner", "head")]),
    # mount family
    "americana-from-mount": (P_mount, "high", "Pin the bent arm to the mat, wrist down", [("P", LIFT_ARM), ("t", "partner", "lw")]),
    "mounted-armbar": (P_juji, "high", "From mount: swing a leg over the face, hips to their shoulder", [("t", "partner", "re")]),
    "cross-collar-choke-from-mount": (P_mount, "high", "Both hands deep in the collar, elbows down", [("t", "partner", "head")]),
    "ezekiel-choke": (P_mount, "high", "Forearm across the throat, hand in your own sleeve", [("t", "partner", "head")]),
    # side control family
    "side-control-americana": (P_side_control, "high", "Their far arm bent up, pin the wrist to the mat", [("P", LIFT_ARM), ("t", "partner", "lw")]),
    "side-control-kimura": (P_side_control, "high", "Figure-four on the near arm, lift it behind their back", [("t", "partner", "re")]),
    "side-control-straight-armbar": (P_side_control, "high", "Trap the far arm straight, press the elbow", [("P", dict(le=(150, 110), lw=(120, 70))), ("t", "partner", "le")]),
    "side-control-triangle": (P_side_control, "high", "Step over the head, lock the legs around head and arm", [("t", "partner", "head")]),
    "north-south-choke": (P_north_south, "high", "Arm around the neck, drop your chest, sprawl", [("t", "partner", "head")]),
    "north-south-triangle": (P_north_south, "high", "Legs lock around head and arm from north-south", [("t", "partner", "head")]),
    "kimura-from-turtle": (P_turtle, "high", "Figure-four on the arm, roll them over it", [("t", "partner", "rw")]),
    # kesa family
    "kesa-leg-americana": (P_kesa, "high", "Bend their trapped arm over your leg", [("t", "partner", "rw")]),
    "kesa-leg-straight-armbar": (P_kesa, "high", "Straighten the trapped arm across your thigh", [("t", "partner", "re")]),
    "kesa-head-and-arm-choke": (P_kesa, "high", "Squeeze head and arm together, lean back", [("t", "partner", "head")]),
    "kesa-kneebar": (P_kesa, "high", "Turn to their legs, trap one, hips into the knee", [("t", "partner", "rk")]),
    # knee on belly
    "baseball-bat-choke": (P_knee_on_belly, "high", "Baseball-bat grip on the collar, spin to their head", [("t", "partner", "head")]),
    "kob-far-side-armbar": (P_knee_on_belly, "high", "They push your knee: pull that arm, step over the head", [("t", "partner", "lw")]),
    # back
    "rear-naked-choke": (P_back, "high", "Arm around the neck, hand to your other biceps", [("Y", dict(re=(240, 176), rw=(170, 182))), ("t", "partner", "head")]),
    "okuri-eri-jime": (P_back, "high", "From behind: one hand pulls the collar across the neck", [("Y", dict(re=(240, 176), rw=(170, 182))), ("t", "partner", "head")]),
    "back-escape": (P_back, "low", "Fight the hands, slide your back to the mat on the choking side", [("a", [(200, 330), (120, 360)])]),
    # judo ground
    "juji-gatame": (P_juji, "high", "Legs over chest and face, their arm between your knees", [("t", "partner", "re")]),
    # guard (you on bottom)
    "closed-guard-armbar": (P_juji, "high", "From guard: hip out, leg over the face, arm straight", [("t", "partner", "re")]),
    "guard-kimura": (P_closed_guard, "low", "Sit up, figure-four on their wrist, fall back", [("t", "partner", "rw")]),
    "triangle-choke": (P_triangle, "low", "One arm in, one out: legs lock around the neck", [("t", "partner", "head")]),
    "guillotine-choke": (P_guillotine, "low", "Head under your arm, forearm under the chin", [("t", "partner", "head")]),
    "omoplata": (P_omoplata, "high", "Legs over their shoulder, bend the arm behind them", [("t", "partner", "rw")]),
    "hip-bump-sweep": (P_closed_guard, "low", "Sit up, post a hand, bump your hips into them", [("a", [(200, 170), (300, 120)])]),
    "scissor-sweep": (P_scissor, "low", "Shin across the belly, chop the knee, pull them over", [("a", [(250, 230), (330, 170)])]),
    "butterfly-sweep": (P_butterfly, "low", "Hooks inside the thighs, fall to a side, lift", [("a", [(220, 280), (320, 230)])]),
    "half-guard-bottom": (P_half_guard, "low", "Trap one of their legs between yours, frame on the chest", []),
    # escapes (you on bottom)
    "elbow-escape": (P_mount, "low", "Elbow to knee, shrimp out, put a leg back in guard", [("a", [(140, 250), (90, 300)])]),
    "upa-escape": (P_mount, "low", "Trap an arm and foot, bridge over that shoulder", [("a", [(220, 200), (300, 110)])]),
    "side-control-hip-escape": (P_side_control, "low", "Frame on neck and hip, shrimp away, knee in", [("a", [(160, 260), (90, 300)])]),
    # passes (you on top)
    "knee-cut-pass": (P_knee_cut, "high", "Knee slices across their thigh to the mat", [("a", [(200, 300), (140, 270)])]),
    "leg-drag": (P_leg_drag, "high", "Pull their legs across, pin the hips, go chest to chest", [("a", [(200, 300), (120, 320)])]),
}


def render(move_id, name):
    pose, you, note, marks = MOVES[move_id]
    P = next((m[1] for m in marks if m[0] == "P"), None)
    Y = next((m[1] for m in marks if m[0] == "Y"), None)
    layers, bodies = build(pose, "high" if you == "high" else "low", P=P, Y=Y)
    for m in marks:
        if m[0] == "t":
            layers += target(*bodies[m[1]][m[2]])
        elif m[0] == "a":
            layers += arrow(m[1])
    return svg(name, note, layers)


def move_names():
    import re
    names = {}
    for f in ("data/moves.ts", "data/moves-research.ts"):
        s = (ROOT / f).read_text()
        for m in re.finditer(r'\n  \{\n    id: "([^"]+)"([\s\S]*?)\n  \}', s):
            n = re.search(r'\bname: "([^"]+)"', m.group(2))
            jp = re.search(r'japaneseName: "([^"]+)"', m.group(2))
            names[m.group(1)] = (n.group(1) if n else m.group(1), jp.group(1) if jp else "")
    return names


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    names = move_names()
    cards = []
    for mid in MOVES:
        name, jp = names.get(mid, (mid, ""))
        title = name if not jp or jp.lower() == name.lower() or mid.startswith(("kesa-leg", "kesa-head", "kesa-knee")) else f"{name}"
        s = render(mid, title)
        (OUT / f"{mid}.svg").write_text(s)
        inline = s.replace("<svg ", '<svg width="230" ', 1)
        cards.append(f'<figure style="width:230px">{inline}<figcaption>{mid}</figcaption></figure>')
    SHEET.write_text("<!doctype html><meta charset=utf-8><style>body{font-family:sans-serif;display:flex;"
                     "flex-wrap:wrap;gap:10px;padding:10px;background:#ddd}figure{margin:0;font-size:11px}</style>" + "".join(cards))
    ids = ",\n".join(f'  "{m}"' for m in MOVES)
    (ROOT / "data" / "diagrams.ts").write_text(
        "// Generated by research/diagrams/make_diagrams.py. Do not edit by hand.\n"
        "// Moves with a drawn diagram in public/diagrams/<id>.svg (shown when no real image exists).\n"
        f"export const diagramMoveIds: ReadonlySet<string> = new Set([\n{ids},\n]);\n")
    missing = [m for m in MOVES if m not in names]
    print(f"wrote {len(MOVES)} diagrams; ids not in data: {missing}")


if __name__ == "__main__":
    main()
