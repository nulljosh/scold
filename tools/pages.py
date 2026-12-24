"""Writes site/index.html, site/brand.html and site/privacy.html. Run it through tools/site.sh.

The nav, the footer, the bird and the hero scene are shared, so they live here once.
"""
import math
import os
import random

SITE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "site")
MAIL = "info@jaybulb.com"

# ---- the bird, from brand/logo/mark.svg. The beak is two halves so that it can open.
BIRD = '''<g class="b-all"><g class="b-head"><g class="b-low"><path class="b-beak" d="M583 400H960.500L959.800 402.200C923.800 469 853.200 514.400 771.900 514.400S620 469 584 402.200Z"/></g><g class="b-up"><path class="b-beak" d="M584 402.200C620 335.400 690.700 290 771.900 290S923.800 335.400 959.800 402.200Z"/></g><path class="b-body" d="M623.700 736.400H333.300V718.800C333.300 678.700 315.400 642.700 287.100 618.500V618.100C234.700 573.900 197.900 512 185.800 441.600C170.300 352.400 126.100 273.200 63 213.700C147 126.400 265.200 72 396 72C476.400 72 552 92.600 617.900 128.700C711.700 178.600 775.500 277.400 775.500 391C775.500 482.100 734.500 563.600 669.900 618.100V618.500C641.600 642.700 623.700 678.700 623.700 718.800Z"/><g class="b-pad"><rect class="b-eye" x="531" y="234" width="81" height="226" rx="17.600"/><rect class="b-eye" x="458" y="306" width="227" height="82" rx="17.600"/><circle class="b-body b-dot" cx="571" cy="347" r="23"/></g></g><g class="b-base"><rect x="334" y="756" width="290" height="55" rx="27.500"/><rect x="360" y="831" width="238" height="55" rx="27.500"/><rect x="413" y="906" width="132" height="46" rx="23"/></g></g>'''.replace("00\"", "\"").replace(".500", ".5")
BOX = 'viewBox="63 72 897 880"'
DEFS = '<svg width="0" height="0" class="defs" aria-hidden="true"><defs><g id="jay">%s</g></defs></svg>' % BIRD.replace("b-all", "").replace("b-head", "").replace("b-pad", "").replace(" b-dot", "")
JAY = '<svg class="jay-s" %s aria-hidden="true"><use href="#jay"/></svg>' % BOX


# ---- the hero scene: flat layers, far to near
def ridge(points):
    return "M" + "L".join("%d %d" % p for p in points) + "V600H-100V600Z"


def firs(seed, count, base, low, high):
    """A row of BC firs, three triangles each."""
    r, d = random.Random(seed), ""
    for i in range(count):
        x = -80 + i * 1760 / count + r.uniform(-18, 18)
        h = r.uniform(low, high)
        w = h * .42
        y = base(x)
        for k in range(3):
            top, ww = y - h + k * h * .24, w * (.5 + k * .25)
            d += "M%d %dl%d %dh%dZ" % (x, top, ww / 2, h * .46, -ww)
    return d


def scene():
    far = [(-100, 420), (90, 250), (170, 300), (300, 150), (372, 214), (430, 168), (560, 330), (700, 260), (860, 390), (1010, 230), (1080, 280), (1210, 110), (1290, 200),
           (1360, 140), (1500, 320), (1600, 270), (1700, 360)]
    hill = "M-100 380C120 280 300 300 520 350S900 440 1120 350S1500 260 1700 340V600H-100Z"
    floor = lambda x: 478 - 34 * (x / 800 - 1) ** 2 + 8 * math.sin(x / 130)
    near = "M" + "L".join("%d %d" % (x, floor(x)) for x in range(-100, 1701, 40)) + "V600H-100Z"
    svg = '<svg class="layer %s" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">%s</svg>'
    out = '<div class="layer sun"></div>'
    cloud = '<i class="cloud c%d"><b></b><b></b><b></b></i>'
    out += '<div class="layer clouds">' + "".join(cloud % i for i in (1, 2, 3)) + "</div>"
    out += svg % ("far", '<path d="%s"/><path class="snow" d="M1210 110L1252 157L1226 150L1206 170L1188 148L1162 158ZM1360 140L1402 204L1378 190L1358 200L1326 169Z"/>' % ridge(far))
    out += svg % ("mid", '<path d="%s"/>' % hill)
    out += svg % ("near", '<path d="%s"/><path d="%s"/>' % (firs(4, 58, lambda x: floor(x) + 6, 60, 128), near))
    return out


HEAD = '''<!doctype html>
<html lang="en" data-light="jay">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>%(title)s</title>
<meta name="description" content="%(desc)s">
<meta name="theme-color" content="#1B5CFF">
<meta property="og:title" content="%(title)s">
<meta property="og:description" content="%(desc)s">
<meta property="og:image" content="https://scold.jaybulb.com/og.png">
<meta property="og:url" content="https://scold.jaybulb.com%(path)s">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="https://scold.jaybulb.com%(path)s">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/Crest-Heavy.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/tokens.css">
<link rel="stylesheet" href="/site.css">
<script>document.documentElement.classList.add("js")</script>
%(more)s</head>
<body class="%(cls)s">
<a class="skip" href="#main">Skip to the page</a>
''' + DEFS + '''
<div class="bar"><nav class="wrap nav" aria-label="Main"><a class="name" href="/">''' + JAY + '''<span>scold</span></a><a href="/#games">Games</a><a href="/brand">Brand</a><a class="hide-s" href="https://github.com/nulljosh/scold">GitHub</a></nav></div>
'''

FOOT = '''
<footer class="foot">
  <div class="wrap">
    <div class="foot-top">
      <p class="foot-line">Thanks for not feeding the birds.</p>
      <nav class="foot-dir" aria-label="Footer">
        <div><h3>Play</h3><a href="https://ringtails.jaybulb.com">Ringtails</a><a href="https://lanternjack.jaybulb.com">Lantern Jack</a><a href="https://vancouvervice.jaybulb.com">Vancouver Vice</a><a href="https://gastown.jaybulb.com">Gastown</a></div>
        <div><h3>Studio</h3><a href="/brand">Brand kit</a><a href="/brand#type">Crest typeface</a><a href="https://github.com/nulljosh/scold">Source</a></div>
        <div><h3>Family</h3><a href="https://jaybulb.com">Jaybulb</a><a href="https://joshuatree.jaybulb.com">Joshua Tree</a><a href="https://flamingo.jaybulb.com">Flamingo</a></div>
        <div><h3>Us</h3><a href="mailto:%s?subject=Scold">Say hello</a><a href="/privacy">Privacy</a></div>
      </nav>
    </div>
    <p class="foot-meta">&copy; 2026 Joshua Trommel. Code and Crest are Apache 2.0. Made in British Columbia.</p>
  </div>
  <div class="roost"><p class="shoo" role="status"></p><div class="wm"><span aria-hidden="true">scold</span>%s</div></div>
</footer>
<script src="/site.js" defer></script>%s
</body>
</html>
'''
PERCH = "".join('<button type="button" class="perch p%d" aria-label="Shoo a jay">%s</button>' % (i, JAY) for i in range(1, 6))


def foot(more=""):
    return FOOT % (MAIL, PERCH, more)


HEART = '<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21.500C7 17.500 1 12.800 1 7.300C1 3.700 3.700 1 7 1C9 1 10.900 2 12 3.700C13.100 2 15 1 17 1C20.300 1 23 3.700 23 7.300C23 12.800 17 17.500 12 21.500Z"/></svg>'

GAMES = [
    ("Ringtails", "https://ringtails.jaybulb.com", "/play/", "ringtails", True, "Raccoons in hats fighting over a living room",
     "Raccoons in somebody else's house.", "A party game for 1 to 8, everybody playing at once. Bots fill the empty seats. Works with keyboards, gamepads and thumbs."),
    ("Lantern Jack", "https://lanternjack.jaybulb.com", "/play/", "lantern-jack", True, "A small hero surrounded by a crowd of monsters at night",
     "Last ten minutes in the dark.", "You move, your weapons fire on their own, and the crowd keeps growing. Beat the boss and let the sun out."),
    ("Vancouver Vice", "https://vancouvervice.jaybulb.com", "/play", "vancouver-vice", False, "Vancouver Vice art: Harbour Centre and a SeaBus at sunset, in the rain",
     "Rent is four grand and it rains nine months a year.", "Steal a car on Granville and lose the cops on the Burrard Bridge, on a map of the real city."),
    ("Gastown", "https://gastown.jaybulb.com", "/app/", "gastown", False, "A crew of four standing in the rain by their first shelter and generator",
     "Raise the Steam Clock.", "Send a crew out in the rain, build machines that run themselves, and keep the lights on. You can play it now, but we're still building it.", "Still being built"),
]


def game(name, url, play, img, film, alt, lead, words, badge=""):
    pic = '<img src="/img/%s.jpg" width="1280" height="720" alt="%s" loading="lazy">' % (img, alt)
    if film:
        pic += '<video data-src="/img/%s.mp4" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>' % img
    return '''<article class="game rise">
    <a class="shot" href="%s" aria-label="%s">%s</a>
    <div><h3>%s</h3>%s<p><b>%s</b> %s</p>
    <div class="row"><a class="btn jay" href="%s%s" aria-label="Play %s">Play</a><a class="btn line" href="%s" aria-label="About %s">About it</a></div></div>
  </article>''' % (url, name, pic, name, '<span class="badge">%s</span>' % badge if badge else "", lead, words, url, play, name, url, name)


def index():
    desc = "Scold makes games in British Columbia: Ringtails, Lantern Jack, Vancouver Vice and Gastown. All free, all playable in your browser."
    page = HEAD % dict(title="Scold. A flock of jays, also a game studio.", desc=desc, path="/", more="", cls="home")
    page += '''<header class="hero" id="top">
  <div class="scene" aria-hidden="true">%s</div>
  <div class="wrap stage">
    <div class="copy">
      <h1>scold</h1>
      <p class="tag">A flock of jays.<br>Also a game studio.</p>
      <div class="row"><a class="btn lamp hero-go" href="#games">See the games</a></div>
    </div>
    <div class="bird">
      <div class="glow"></div>
      <svg class="big" %s role="img" aria-label="The Scold bird: a blue jay whose head is a light bulb and whose eye is a D-pad">%s</svg>
      <p class="bubble" role="status"><span>Go on, press the eye.</span></p>
      <button class="eye" type="button" aria-label="Press the bird's eye"></button>
      <div class="over" hidden><p class="over-t">Game over</p><p class="over-n"></p><button type="button" class="btn lamp again">Continue</button></div>
    </div>
  </div>
  <svg class="front" viewBox="0 0 1600 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 96C260 20 560 118 860 84S1330 14 1600 66V201H0Z"/></svg>
  <div class="props" aria-hidden="true"></div>
  <div class="hud" hidden><span class="lives" role="img">%s</span><button type="button" class="mute" aria-pressed="false">Sound on</button></div>
</header>

<main id="main">
<section class="games" id="games"><div class="wrap">
  <h2 class="rise">Four games, all free.</h2>
  %s
</div></section>

<section class="flock"><div class="wrap">
    <h2 class="h rise">A group of jays is called a scold.</h2>
    <div class="rise"><p>They are loud, clever and always up to something, which felt right.</p>
    <p>One jay makes software: that is <a href="https://jaybulb.com">Jaybulb</a>, our cousin. A whole scold of them makes games.</p></div>
  </div>
  <div class="birds" aria-hidden="true">%s</div>
</section>

<section class="peek"><div class="wrap rise">
  <div><h2 class="h">Steal our homework.</h2><p>The logo, the colours, our own typeface and every button, on one page.</p></div>
  <a class="btn lamp" href="/brand">Open the brand kit</a>
</div></section>
</main>
''' % (scene(), BOX, BIRD, HEART * 4, "\n  ".join(game(*g) for g in GAMES), JAY * 6)
    return page + foot('\n<script src="/bird.js" defer></script>')


COLOURS = [("Jay", "#1B5CFF", "Lead with this one.", "#fff", "w2"), ("Night", "#0B1533", "Words and dark screens.", "#fff", "w1x"), ("Lamp", "#FFCA30", "The one thing to look at.", "#0B1533", ""),
           ("Mist", "#EEF2FB", "Quiet panels.", "#0B1533", ""), ("Slate", "#5B6785", "Second-level words.", "#fff", ""), ("Go", "#12B76A", "Health, saved, online.", "#0B1533", ""),
           ("Stop", "#F0384F", "Damage, delete, errors.", "#0B1533", ""), ("Deep jay", "#123FB8", "Pressed buttons.", "#fff", "")]
PAD = '<svg viewBox="0 0 100 100" aria-label="D-pad" role="img"><rect x="32" y="0" width="36" height="100" rx="8"/><rect x="0" y="32" width="100" height="36" rx="8"/><circle cx="50" cy="50" r="10"/></svg>'


def brand():
    tiles = [("", "Blue", "mark"), ("t-night", "On dark", "mark-on-dark"), ("t-jay", "White on blue", "icon"), ("t-lamp", "On yellow", None), ("t-one", "One colour", "mark-one-colour")]
    marks = "".join('<div class="tile %s">%s<p>%s%s</p></div>' % (c, JAY, n, ' <a href="/kit/logo/%s.svg" download>SVG<span class="vh">, %s</span></a>' % (f, n) if f else "") for c, n, f in tiles)
    sw = "".join('<button type="button" class="sw %s" data-hex="%s" style="background:%s;color:%s"><b>%s</b><span>%s</span><em>%s</em></button>' % (cls, h, h, ink, n, use, h) for n, h, use, ink, cls in COLOURS)
    glyphs = "".join("<span>%s</span>" % c for c in "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789?!$%#@*+").replace("&", "&amp;")
    page = HEAD % dict(title="Scold brand kit", desc="The Scold logo, colours, Crest typeface, buttons and rules, with everything to download.", path="/brand", more="", cls="brand")
    page += '''<header class="bhero"><div class="wrap">
  <div><h1>Brand kit</h1><p class="tag">Everything a jay needs to look like the rest of the flock.</p>
  <div class="row"><a class="btn lamp" href="/kit/scold-brand-kit.pdf">Open the PDF</a><a class="btn line" href="/kit/scold-logos.zip" download>Logos</a><a class="btn line" href="/kit/crest-fonts.zip" download>Crest</a><a class="btn line" href="/tokens.css" download>tokens.css</a></div></div>
  %s
</div></header>
<main id="main" class="kit">
<section id="logo"><div class="wrap">
  <h2 class="h">The bird</h2>
  <p class="lead">A jay whose head is a light bulb and whose eye is a D-pad. We write the name lowercase in the logo, and as Scold in a sentence.</p>
  <div class="tiles">%s</div>
  <div class="two">
    <div><div class="clear"><div>%s<span>scold</span></div></div><h3>Give it room</h3><p>One D-pad of space on every side. Never smaller than 48 pixels. Under that, use the app icon.</p></div>
    <div><div class="wrong"><div class="w1">%s</div><div class="w2">%s</div><div class="w3">%s</div></div><h3>Leave it alone</h3><p>No new colours, no blue on blue, no squashing.</p></div>
  </div>
</div></section>

<section id="colour"><div class="wrap">
  <h2 class="h">Colour</h2>
  <p class="lead">Press one to copy it. Small words need a contrast of 4.5 or better, and green and red always bring a tick or a cross.</p>
  <div class="sws">%s</div><p class="vh" role="status" id="copied"></p>
</div></section>

<section class="type" id="type"><div class="wrap">
  <h2 class="h">Crest</h2>
  <p class="lead">Our own typeface, drawn from scratch by one short program. Tall lowercase, squarish rounds, and dots borrowed from the middle of the D-pad. Type over it.</p>
  <input class="try" value="Press start" aria-label="Type anything to try Crest" spellcheck="false" autocomplete="off" maxlength="40">
  <div class="weights" role="group" aria-label="Weight"><button type="button" data-w="400" aria-pressed="false">Regular</button><button type="button" data-w="600" aria-pressed="false">Semibold</button><button type="button" data-w="700" aria-pressed="false">Bold</button><button type="button" data-w="800" aria-pressed="true">Heavy</button></div>
  <div class="glyphs" aria-hidden="true">%s</div>
</div></section>

<section id="screens"><div class="wrap">
  <h2 class="h">Game screens</h2>
  <p class="lead">Buttons, prompts and a pause menu, all real. Tab through them: the chosen one gets a ring as well as a colour.</p>
  <div class="two parts">
    <div class="shelf">
      <h3>Buttons</h3>
      <div class="row"><button type="button" class="btn jay">Play</button><button type="button" class="btn lamp">Continue</button><button type="button" class="btn line">Settings</button><button type="button" class="btn quit">Quit</button></div>
      <h3>States</h3>
      <div class="row"><button type="button" class="btn jay">Normal</button><button type="button" class="btn jay is-on">Chosen</button><button type="button" class="btn jay is-down">Pressed</button><button type="button" class="btn" disabled>Locked</button></div>
      <h3>Prompts</h3>
      <div class="prompts">%s<i style="background:var(--go)">A</i><i style="background:var(--stop)">B</i><i style="background:var(--jay);color:#fff">X</i><i style="background:var(--lamp)">Y</i></div>
      <p>Xbox shown. Always match the player's controller.</p>
      <h3>Corners and space</h3>
      <div class="corners"><i style="border-radius:8px">8</i><i style="border-radius:24px">24</i><i style="border-radius:48px">48</i></div>
      <p>Space goes up in steps of 8.</p>
    </div>
    <div class="pause">
      <div class="pause-top"><span class="lives" role="img" aria-label="3 of 4 lives">%s</span><span class="coins"><i></i>1,024</span></div>
      %s<p class="over-t">Game paused</p>
      <button type="button" class="btn lamp">Keep playing</button><button type="button" class="btn row-b">Controls</button><button type="button" class="btn row-b">Save and quit</button>
    </div>
  </div>
</div></section>

<section id="voice"><div class="wrap">
  <h2 class="h">Voice</h2>
  <p class="lead">Loud, clever, always up to something. Short sentences. One joke a screen.</p>
  <div class="two says">
    <div><h3><span class="ok">&#10003;</span> Say</h3><p>Raccoons in somebody else's house.</p><p>Bots fill the empty seats.</p><p>That was my eye.</p></div>
    <div><h3><span class="no">&times;</span> Don't say</h3><p>An immersive multiplayer experience.</p><p>AI-powered opponents.</p><p>An error has occurred.</p></div>
  </div>
</div></section>
</main>
''' % (JAY, marks, JAY, JAY, JAY, JAY, sw, glyphs, PAD, HEART * 4, JAY)
    return page + foot()


def privacy():
    page = HEAD % dict(title="Privacy: Scold", desc="What this website keeps, which is very little.", path="/privacy", more="", cls="plain")
    return page + '''<main id="main" class="page"><h1>Privacy</h1>
<p>Last updated December 24, 2026</p>
<h2>This website</h2><p>No accounts, no cookies and no ads. The site is served by Cloudflare, which keeps standard request logs and counts visits. What you type to try the typeface stays in your browser. So does how many times you poked the bird.</p>
<h2>The games</h2><p>Each game has its own page: <a href="https://ringtails.jaybulb.com/privacy">Ringtails</a>, <a href="https://lanternjack.jaybulb.com/privacy">Lantern Jack</a>, <a href="https://vancouvervice.jaybulb.com/privacy">Vancouver Vice</a> and <a href="https://gastown.jaybulb.com/privacy">Gastown</a>.</p>
<h2>Contact</h2><p>Questions: <a href="mailto:%s">%s</a></p></main>
''' % (MAIL, MAIL) + foot()


if __name__ == "__main__":
    for name, page in (("index", index()), ("brand", brand()), ("privacy", privacy())):
        with open(os.path.join(SITE, name + ".html"), "w") as f:
            f.write(page)
        print("wrote", name)
