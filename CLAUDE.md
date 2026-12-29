# Scold

Joshua's game studio, cousin of Jaybulb. This repo is the brand, the Crest typeface and scold.jaybulb.com. The games have their own repos.

- The bird is approved. Never redraw it; change `tools/bird.py` only to add colours. `tools/icon.py` shades those shapes for the app icon.
- Numbers live in three places that must agree: `tools/kit.py`, `site/tokens.css`, `docs/brand.md`.
- `tools/pages.py` writes the site's HTML. Never edit `site/*.html` by hand. `site/bird.js` is the bird's act: one function a gag, in order.
- `type/build_font.py` draws Crest. After a change, copy the ttf files to `~/Library/Fonts`, then rebuild every page.
- `tools/kit.py [page/5 logo/mark ...]` draws in Pixelmator Pro (needs `PYTHONPATH=~/Documents/Code/turing/scripts/pixelmator` on the Mac Mini). It imports `pxkit.py` from the `logo` skill, which drives turing's `pxm.py`. One document at a time.
- `sh tools/site.sh` copies brand files into `site/` (gitignored there); `sh tools/site.sh deploy` puts it live. A push deploys nothing.
- Only show games that are live, with real footage (`site/img/*.mp4`, under 10 seconds, no sound). The footer is one dithered bird on a canvas in `site/site.js`, never big text. A new game goes in `GAMES` in `tools/games.py`; the cards, footer and privacy page follow. The count in the headings is written by hand.
- Test the page on a phone size and in dark mode before deploying.
