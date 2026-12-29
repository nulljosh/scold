"""The app icon: the approved bird filling the tile as a lit bulb, with light and depth.

    python3 tools/icon.py        brand/logo/icon.svg, icon*.png and Scold.icon   (needs rsvg-convert, magick)

The shapes are the ones in brand/logo/mark.svg, only scaled and shaded. Never redraw them here.
"""
import json
import os
import re
import subprocess

LOGO = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "brand", "logo")
# scale and offset that take the mark's own 1024 grid to a full tile
FIT = "translate(-58 -41) scale(1.108)"


def shapes():
    """Path data out of the mark, by name."""
    svg = open(os.path.join(LOGO, "mark.svg")).read()
    return dict((i, d) for i, d in re.findall(r'<path id="([^"]+)"[^>]*? d="([^"]+)"', svg))


BEAK_LOW = "M583 400H960.5L959.8 402.2C923.8 469 853.2 514.4 771.9 514.4S620 469 584 402.2Z"
BEAK_UP = "M584 402.2C620 335.4 690.7 290 771.9 290S923.8 335.4 959.8 402.2Z"


def defs():
    lin = lambda i, stops, x1=0, y1=0, x2=0, y2=1: '<linearGradient id="%s" x1="%s" y1="%s" x2="%s" y2="%s">%s</linearGradient>' % (
        i, x1, y1, x2, y2, "".join('<stop offset="%s" stop-color="%s"/>' % s for s in stops))
    return "".join([
        lin("sky", [(0, "#4C8BFF"), (.55, "#1B5CFF"), (1, "#0F3596")]),
        '<radialGradient id="halo" cx=".5" cy=".4" r=".5"><stop offset="0" stop-color="#FFE9A6" stop-opacity=".75"/>'
        '<stop offset=".6" stop-color="#FFCA30" stop-opacity=".18"/><stop offset="1" stop-color="#FFCA30" stop-opacity="0"/></radialGradient>',
        '<radialGradient id="glass" gradientUnits="userSpaceOnUse" cx="330" cy="200" r="640"><stop offset="0" stop-color="#FFFFFF"/>'
        '<stop offset=".5" stop-color="#F4F7FF"/><stop offset="1" stop-color="#B9CCFA"/></radialGradient>',
        '<radialGradient id="lit" gradientUnits="userSpaceOnUse" cx="478" cy="640" r="330"><stop offset="0" stop-color="#FFC93C" stop-opacity=".95"/>'
        '<stop offset=".45" stop-color="#FFE08A" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9A6" stop-opacity="0"/></radialGradient>',
        lin("beak-up", [(0, "#FFE684"), (1, "#FFC21F")]), lin("beak-low", [(0, "#F0AE00"), (1, "#C98500")]),
        lin("pad", [(0, "#4F8BFF"), (1, "#1449E0")]),
        lin("metal", [(0, "#8696C4"), (.22, "#39487A"), (.6, "#1A2547"), (1, "#0B1533")]),
        '<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>',
        '<filter id="tight" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>',
    ])


def bird():
    d = shapes()
    body, screws = d["Jay"], [d["Screw-1"], d["Screw-2"], d["Tip"]]
    pad = [d["D-pad-up"], d["D-pad-across"]]
    both = lambda paths, attrs: "".join('<path d="%s" %s/>' % (p, attrs) for p in paths)
    return "".join([
        '<clipPath id="skull"><path d="%s"/></clipPath>' % body,
        # the shadow it throws, then the screw base
        '<g transform="translate(0 26)" filter="url(#soft)" opacity=".42">%s</g>' % both([body, BEAK_LOW, BEAK_UP] + screws, 'fill="#06102E"'),
        both(screws, 'fill="url(#metal)"'),
        # the beak sits behind the head, two halves, with the head's shadow on it
        '<clipPath id="bill"><path d="%s"/><path d="%s"/></clipPath>' % (BEAK_LOW, BEAK_UP),
        '<path d="%s" fill="url(#beak-low)"/><path d="%s" fill="url(#beak-up)"/>' % (BEAK_LOW, BEAK_UP),
        '<g clip-path="url(#bill)"><g transform="translate(24 8)" filter="url(#tight)" opacity=".38"><path d="%s" fill="#3A1D00"/></g></g>' % body,
        '<path d="M816 322C852 318 892 334 922 366" fill="none" stroke="#FFF6C9" stroke-width="13" stroke-linecap="round"/>',
        # the glass, lit from inside, shaded along its lower edge
        '<path d="%s" fill="url(#glass)"/>' % body,
        '<g clip-path="url(#skull)"><rect x="60" y="60" width="760" height="700" fill="url(#lit)"/>',
        '<path d="%s" fill="none" stroke="#6D8CE6" stroke-width="44" opacity=".45" transform="translate(-20 -14)" filter="url(#soft)"/>' % body,
        '</g>',
        # the glint on the glass
        '<path d="M186 250C232 172 312 126 404 122" fill="none" stroke="#FFFFFF" stroke-width="30" stroke-linecap="round"/>',
        '<circle cx="164" cy="300" r="15" fill="#FFFFFF"/>',
        # the eye, a raised D-pad
        '<g transform="translate(0 13)">%s</g>' % both(pad, 'fill="#0B2C9E"'),
        both(pad, 'fill="url(#pad)"'),
        '<path d="M552 244H592" stroke="#A9C5FF" stroke-width="9" stroke-linecap="round"/>',
        '<circle cx="571" cy="347" r="23" fill="#FFFFFF"/><circle cx="571" cy="351" r="17" fill="#E3EBFF"/>',
    ])


def svg(background):
    back = ('<rect width="1024" height="1024" fill="url(#sky)"/><rect width="1024" height="1024" fill="url(#halo)"/>') if background else ""
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">'
            '<defs>%s</defs>%s<g transform="%s">%s</g></svg>\n') % (defs(), back, FIT, bird())


def render(source, out, px):
    subprocess.run(["rsvg-convert", "-w", str(px), "-h", str(px), source, "-o", out], check=True)


def main():
    icon = os.path.join(LOGO, "icon.svg")
    with open(icon, "w") as f:
        f.write(svg(True))
    for name, px in (("icon", 1024), ("icon-512", 512), ("icon-180", 180), ("icon-32", 32)):
        out = os.path.join(LOGO, name + ".png")
        render(icon, out, px)
        subprocess.run(["magick", out, "-alpha", "off", out], check=True)
    bundle = os.path.join(LOGO, "Scold.icon")
    os.makedirs(os.path.join(bundle, "Assets"), exist_ok=True)
    loose = os.path.join(bundle, "Assets", "glyph.svg")
    with open(loose, "w") as f:
        f.write(svg(False))
    render(loose, os.path.join(bundle, "Assets", "glyph.png"), 1024)
    os.remove(loose)
    rgb = lambda r, g, b: "extended-srgb:%.3f,%.3f,%.3f,1.0" % (r / 255, g / 255, b / 255)
    with open(os.path.join(bundle, "icon.json"), "w") as f:
        json.dump({"fill": {"linear-gradient": [rgb(76, 139, 255), rgb(15, 53, 150)]},
                   "groups": [{"layers": [{"glass": False, "image-name": "glyph.png", "name": "bird"}],
                               "shadow": {"kind": "none", "opacity": 0}, "specular": False,
                               "translucency": {"enabled": False, "value": 0}}],
                   "supported-platforms": {"squares": "shared"}}, f, indent=2)
        f.write("\n")
    print("wrote", icon, "and", bundle)


if __name__ == "__main__":
    main()
