![Scold: a flock of jays, also a game studio](brand/kit/1-cover.png)

A group of jays is called a scold. [Jaybulb](https://jaybulb.com) is one jay making software. This is the whole flock, making games.

## Games

- [Crimecouver](https://crimecouver.jaybulb.com): steal a car in the real Vancouver
- [Ringtails](https://ringtails.jaybulb.com): small animals in somebody else's house, for 1 to 8 players
- [Bagholder](https://bagholder.jaybulb.com): sell a gold mine with no gold in it, then meet everyone you called
- [Lantern Jack](https://lanternjack.jaybulb.com): last ten minutes in the dark
- [Ho Ho Horde](https://hohohorde.jaybulb.com): light twelve houses before midnight
- [Gastown](https://gastown.jaybulb.com): send a crew out in the rain and raise the Steam Clock. Still being built
- [Bedtime](https://bedtime.jaybulb.com): you are Mom, and there is no moon suit
- [Sterling](https://sterling.jaybulb.com): a very rich duck, a very deep vault
- [Joshémon](https://joshemon.jaybulb.com): a whole adventure on one Game Boy Advance cartridge
- [Dowser](https://dowser.jaybulb.com): bring the water home
- [Hamurapi](https://hamurapi.jaybulb.com): be king for ten years
- [Sockeye](https://sockeye.jaybulb.com): draw it, press play, watch

You can play all of them in your browser.

## What's here

- `brand`: the logos and the [brand kit](brand/kit/scold-brand-kit.pdf), with their Pixelmator files
- `type`: Crest, our typeface, and the program that draws it
- `site`: the website
- [`docs/brand.md`](docs/brand.md): the rules in words

## Build

    pip install fonttools skia-pathops brotli
    python type/build_font.py    # the font
    python tools/icon.py         # the app icon
    sh tools/site.sh             # the website, into site/

Code and Crest are [Apache 2.0](LICENSE). The name, the bird and the logos [stay ours](NOTICE).
