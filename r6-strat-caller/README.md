# Siege Strat Caller

An in-match companion for Rainbow Six Siege. Pick attack or defense, the map, the site and the bans, and it builds a five-op lineup with backups, a site plan, enemy threats with counters and a ban call.

Current season: **Y11S4 Operation Vital Signal** · 15-map ranked pool.

## Use it
Open the GitHub Pages link on your phone or second monitor during a match. Your side, map, bans and "our mains" are saved per device.

## Update the meta
Everything season-specific lives in `data.js`:
- operator tiers, roles and notes (`OPS`)
- ban rates (`BANPCT`) and counters (`COUNTER`)
- map and site plans (`MAPS`)

Edit it, commit, and the live site updates for everyone within a minute or two (they just refresh).

## Setup (one time)
1. Create a new public repo on GitHub, e.g. `r6-strat-caller`.
2. Upload `index.html`, `data.js`, `README.md` and `.nojekyll` (or push them with git).
3. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root → Save.
4. Share `https://<your-username>.github.io/r6-strat-caller/`.

Sources: Ubisoft Y11S4 designer's notes and Y11S3.3 ranked ban data; site setups verified for Y11S4.
