# PolyKit theme packs

Seven theme addons for [PolyKit](https://github.com/AL-Sayed1/polykit). Each one adds a light and a dark theme to **Settings > Appearance**, next to PolyKit's own. Everything is drawn on your computer: no fonts or pictures are downloaded.

| Pack | Themes | Extra |
| --- | --- | --- |
| **Kip Terminal** | Kip Terminal (dark amber phosphor), Kip Terminal Paper (light) | Every word in monospace, a phosphor glow, and a CRT screen effect (scanlines and curved-glass shading). Switch the effect in Settings > Appearance or with `Ctrl+Alt+C` (`⌘⌥C` on a Mac). |
| **Linen & Sage** | Linen (light), Moss (dark) | Made of cloth: undyed flax and sage book cloth by day, dark green wool by night, with stitched hems and embroidered sage. |
| **Aurora** | Aurora (dark), Aurora Dawn (light) | The northern lights drift slowly behind frosted-glass panels; the dark theme dims them in Help, Notebooks, Decks and Moodle. Turn the drift off in Settings > Appearance for a still sky; it also holds still when your computer asks for less motion. |
| **Duo-ish** | Duo-ish Light, Duo-ish Dark | Bright green, thick outlines, rounded letters and chunky buttons that press down. Inspired by Duolingo's look; not made by or connected with Duolingo. |
| **Departures** | Platform (light), Last Train (dark) | A tiled railway station: the sidebar is a line map, your next class is on the departure board, and classes and tasks are stops on coloured lines. |
| **Courtyard** | Courtyard (light), Lantern (dark) | White plaster and glazed star tiles by day; the same walls at night, lit through a pierced lantern. |
| **Chalk & Paper** | Exercise Book (light), Blackboard (dark) | Drawn by hand: squared paper, ballpoint and highlighters by day, a slate board and chalk by night. |

## Install

In PolyKit, open **Settings > Addons > Browse Addons** and press **Install** on a pack. Or download its `.pkaddon` file from the [releases](https://github.com/AL-Sayed1/polykit-theme-packs/releases) and choose it under **Settings > Addons**. Restart PolyKit when asked, then pick a theme in **Settings > Appearance**. Picking Light, Dark or System goes back to PolyKit's own themes.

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

GPL-3.0-only, like PolyKit. The fonts packed with some themes are under the SIL Open Font License (each pack's `fonts/OFL.txt`): Alegreya and Alegreya Sans in Linen & Sage, Nunito in Duo-ish, Barlow and Barlow Semi Condensed in Departures, El Messiri and Mada in Courtyard, Shantell Sans and Atkinson Hyperlegible Next in Chalk & Paper.
