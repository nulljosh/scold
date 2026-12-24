<p align="center"><img src="brand/logo/icon-180.png" width="96" alt="The Scold bird"></p>
<h1 align="center">Scold</h1>
<p align="center"><b>A flock of jays. Also a game studio.</b></p>
<p align="center">
<a href="https://scold.jaybulb.com"><img src="https://img.shields.io/badge/site-scold.jaybulb.com-1B5CFF?style=flat-square" alt="Site"></a>
<img src="https://img.shields.io/badge/licence-Apache_2.0-555?style=flat-square" alt="Apache 2.0">
</p>

[![The Scold cover: a white jay with a light bulb head on blue](brand/kit/1-cover.png)](https://scold.jaybulb.com)

A group of jays is called a scold. [Jaybulb](https://jaybulb.com) is one jay making software. Scold is the whole flock, making games.

## The games

- **[Ringtails](https://ringtails.jaybulb.com)**: raccoons in somebody else's house, for 1 to 8 players
- **[Lantern Jack](https://lanternjack.jaybulb.com)**: last ten minutes in the dark
- **[Vancouver Vice](https://vancouvervice.jaybulb.com)**: steal a car in the real Vancouver

All free, all in your browser.

## What's in here

- `brand/logo`: the bird and the wordmark as PNG, SVG and Pixelmator files
- `brand/kit`: the six-page [brand kit](brand/kit/scold-brand-kit.pdf), one Pixelmator file a page
- `type`: Crest, our typeface, in four weights, and the program that draws it
- `site`: the website and its design tokens (`site/tokens.css`)
- `docs/brand.md`: the rules in words

## Build

The font needs Python with `fonttools`, `skia-pathops` and `brotli`:

    python type/build_font.py

The logos and pages are drawn in Pixelmator Pro on a Mac by `tools/kit.py`. That one also uses a drawing helper that isn't in this repo yet, so start from the Pixelmator files if you just want to change something.

The site is plain files: `sh tools/site.sh`, then open `site/`.

## Licence

Code and Crest: Apache 2.0. The name, the bird and the logos stay ours. See [NOTICE](NOTICE).
