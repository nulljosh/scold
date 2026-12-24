[![Scold: a flock of jays, also a game studio](brand/kit/1-cover.png)](https://scold.jaybulb.com)

A group of jays is called a scold. [Jaybulb](https://jaybulb.com) is one jay making software. This is the whole flock, making games.

**[scold.jaybulb.com](https://scold.jaybulb.com)**

## Games

- [Ringtails](https://ringtails.jaybulb.com): raccoons in somebody else's house, for 1 to 8 players
- [Lantern Jack](https://lanternjack.jaybulb.com): last ten minutes in the dark
- [Vancouver Vice](https://vancouvervice.jaybulb.com): steal a car in the real Vancouver
- [Gastown](https://gastown.jaybulb.com): send a crew out in the rain and raise the Steam Clock. Still being built

You can play all of them in your browser.

## What's here

- `brand`: the logos and the [brand kit](brand/kit/scold-brand-kit.pdf), with their Pixelmator files
- `type`: Crest, our typeface, and the program that draws it
- `site`: the website
- [`docs/brand.md`](docs/brand.md): the rules in words

## Build

    pip install fonttools skia-pathops brotli
    python type/build_font.py    # the font
    sh tools/site.sh             # the website, into site/

Code and Crest are [Apache 2.0](LICENSE). The name, the bird and the logos [stay ours](NOTICE).
