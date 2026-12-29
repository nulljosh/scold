# The Scold brand

The pictures are in [the kit](../brand/kit/scold-brand-kit.pdf). This is the same thing in words.

## Voice
Loud, clever, always up to something. Short sentences. A joke is welcome, one per screen. We write the name lowercase in the logo and as Scold in a sentence.

## The bird
A jay whose head is a light bulb and whose eye is a D-pad.

- Keep one D-pad of clear space on every side
- 48 pixels is the smallest. Under that, use the app icon
- Four versions: blue, on dark, white on blue, one colour
- Don't recolour it, put blue on blue, or leave parts out

## App icon
The same bird filling the tile, drawn as a lit bulb: glass head, raised D-pad, gold beak, metal base, on a blue that darkens downward. `tools/icon.py` shades the approved shapes and writes the SVG, the PNGs and `Scold.icon`. Shading is for the icon only. The logo stays flat.

## Colour

| Name | Hex | Use |
|---|---|---|
| Jay | `#1B5CFF` | Lead with this one |
| Night | `#0B1533` | Words and dark screens |
| Lamp | `#FFCA30` | The one thing to look at |
| Mist | `#EEF2FB` | Quiet panels |
| Slate | `#5B6785` | Second-level words |
| Go | `#12B76A` | Health, saved, online |
| Stop | `#F0384F` | Damage, delete, errors |
| Stop ink | `#C81E37` | Red words on Mist |
| Deep jay | `#123FB8` | Pressed buttons |

Small words need a contrast of 4.5 or better. Go and Stop always carry a tick or a cross.

## Crest
Version 2. Squarish rounds, every outside corner rounded like the arms of the D-pad, dots from its centre. Heavy for titles, Bold for buttons, Regular for reading. On a 1080p game screen: 72, 40, 32 and never under 24.

Besides the alphabet it has French and Spanish accents, and the things a game needs: ← ↑ → ↓ arrows, ✚ D-pad, ♥ life, ● coin, …

## The system
All in `site/tokens.css`.

- Space: 8, 16, 24, 32, 48, 64, 96
- Corners on the web: 8, 16 (buttons in a menu), 24 (cards, windows), pill (buttons on the page). Game screens keep 8, 24, 48
- Depth: flat until it can be picked up. `--shadow-1` for cards, `--shadow-2` for windows
- Motion: `--pop` overshoots a little then settles. None when the player asks for less motion

## Game screens
- Space in steps of 8. Corners 8, 24 or 48
- The chosen button gets a ring as well as a colour
- Lives are hearts, an empty life is an outline, coins are circles
- Button prompts match the player's controller
- "a scold game" goes under every title
