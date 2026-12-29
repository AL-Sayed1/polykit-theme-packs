# polykit-theme-packs

Seven PolyKit theme addons in one repository. Read README.md for layout and build.

- A theme is `api.themes.register` with CSS variables only (no `url()`). Extra CSS in `styles/` must be scoped to `html[data-pk-theme="<id>:<theme>"]` or to a class the pack's own script sets while its theme is on, so nothing changes under any other theme.
- Layers a pack adds over or under the window (the CRT effect, the aurora sky) take no clicks (`pointer-events: none`), are removed when the theme is switched off, and rest under `prefers-reduced-motion`.
- App scripts: classic scripts, no `eval` or `new Function`, no network, no remote assets or fonts.
- Releases: raise `version` in a pack's `addon.json` in the same change as the pack. The Addons workflow releases it and writes `addons.json`; never edit that file or make releases by hand.
- Git: every commit is new on top of `main` (never amend, squash, rebase or force-push), authored by AL-Sayed1, with no co-author or "Generated with" lines.
- Pixel Town's pictures are never edited by hand: change `tools/pixel-town/town.px.js` and run `node tools/pixel-town/pictures.js` (needs claude-pxl beside this repository, or `PXL_DIR`). Its letters come from `python3 tools/pixel-town/letters.py`. Scissors & Glue's come from `python3 tools/scissors-glue/pictures.py` (set `ELECTRON`).
- A pack with a picture in the sidebar has the same "Sidebar art" switch as the others in Settings > Appearance. Every switch a pack adds there shows only while one of its themes is on.
