# PolyKit theme packs

Seven theme addons for [PolyKit](https://github.com/AL-Sayed1/polykit). Each one adds a light and a dark theme to **Settings > Appearance**, next to PolyKit's own. Everything is drawn on your computer: no fonts or pictures are downloaded.

| Pack | Themes | Extra |
| --- | --- | --- |
| **Kip Terminal** | Kip Terminal (dark amber phosphor), Kip Terminal Paper (light) | Every word in monospace, a phosphor glow, and a CRT screen effect (scanlines and curved-glass shading). Switch the effect in Settings > Appearance or with `Ctrl+Alt+C` (`⌘⌥C` on a Mac). |
| **Linen & Sage** | Linen (light), Moss (dark) | Made of cloth: undyed flax and sage book cloth by day, dark green wool by night, with stitched hems and embroidered sage. |
| **Aurora** | Aurora (dark), Aurora Dawn (light) | The northern lights drift slowly behind frosted-glass panels; the dark theme dims them in Help, Notebooks, Decks, Moodle and Canvas. Turn the drift off in Settings > Appearance for a still sky; it also holds still when your computer asks for less motion. |
| **Duo-ish** | Duo-ish Light, Duo-ish Dark | Bright green, thick outlines, rounded letters and chunky buttons that press down. Inspired by Duolingo's look; not made by or connected with Duolingo. |
| **Chalk & Paper** | Exercise Book (light), Blackboard (dark) | Drawn by hand: squared paper, ballpoint and highlighters by day, a slate board and chalk by night. |
| **Pixel Town** | Main Street (light), Rooftop (dark) | The town outside Kip's window in pixel art: the corner café and the bus by day, the roof under string lights and the last train by night, with its own blocky letters. |
| **Scissors & Glue** | Morning (light), Moonlight (dark) | Cut out of coloured paper: green hills, a sun and a bus by day, the same hills under stars on strings by night. The focus timer is the sun, or the moon. |

## Install

In PolyKit, open the Addon Store from **Settings > Addons**, press **Get** on a pack, then **Use Theme**. Or download its `.pkaddon` file from the [releases](https://github.com/AL-Sayed1/polykit-theme-packs/releases) and double-click it. The themes are also in **Settings > Appearance**. Picking Light, Dark or System goes back to PolyKit's own themes.

## Build

Needs Node 18 or newer and PolyKit's source in a folder next to this one (or set `POLYKIT_DIR`).

```
node tools/build.js          # check and test every pack
node tools/build.js --pack   # also write <pack>/dist/<id>-<version>.pkaddon
```

A theme is CSS variables registered with `api.themes.register`. Anything more (the CRT layer, the aurora sky) is CSS in the pack's `styles/`, scoped to `html[data-pk-theme="<pack>:<theme>"]`, so it only applies while that theme is picked.

## Release

Raise `version` in the pack's `addon.json` and push to `main`. The **Addons** workflow releases it as `<id>-v<version>` and updates `addons.json`, which PolyKit reads. Never edit `addons.json` by hand. `listing.json` sets how a pack is listed. Release notes are optional: `.github/release-notes/<id>-v<version>.md`.

## Licence

GPL-3.0-only, like PolyKit. The fonts packed with some themes are under the SIL Open Font License (each pack's `fonts/OFL.txt`): Alegreya and Alegreya Sans in Linen & Sage, Nunito in Duo-ish, Shantell Sans and Atkinson Hyperlegible Next in Chalk & Paper, Lexend in Pixel Town, Londrina Solid and Outfit in Scissors & Glue. Pixel Town's art is drawn with [claude-pxl](https://github.com/crsolver/claude-pxl).
