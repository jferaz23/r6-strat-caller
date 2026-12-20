# Siege Strat Caller

An in-match companion for our Rainbow Six Siege squad, hosted on GitHub Pages. Pick attack or defense, the map,
the site and the bans, and it builds a five-op lineup with backups, a site plan, enemy threats with counters and
a ban call. User-facing guide: `README.md`.

- Repo: https://github.com/jferaz23/r6-strat-caller (branch `main`)
- Live site: https://jferaz23.github.io/r6-strat-caller/ (Pages deploys from `main` / root, ~1 min after a push)

## Files
- `index.html`: the whole app (vanilla JS, no build step, no dependencies besides Google Fonts). It loads
  `data.js` with `<script src="data.js">`. Don't change it unless the user asks for a feature.
- `data.js`: all season-specific data, as plain globals:
  - `OPS`: `{atk: [...], def: [...]}`, each entry `[name, tier "S"|"A"|"B"|"C", [roles], one-line note]`.
    Attack roles: hard, support, intel, entry, flank, shield, vertical. Defense roles: denial, antiutil, anchor,
    intel, roam.
  - `BANRATE`: readable ban-rate text per op (PC / console). `BANPCT`: one ranked ban % per op; it drives the
    ban advice and threat order.
  - `RISING`: Set of ops buffed this season (they get a "this season's buff" tag).
  - `COUNTER`: how to beat each op, keyed by op name.
  - `MAPS`: array of `{n, atk:[favored ops], def:[favored ops], note, sites:[[site name, attack plan, defense plan,
    [site attack ops], [site defense ops]], ...]}`.
  - `SLOTS`: the 5 lineup roles per side: `{atk:[...], def:[...]}`, each `[role key, label, [roles], tip]`.
  - `HARDEXEC`: Set of ops nudged down for a Gold/Plat stack (used by `teamBonus`).
  - `teamBonus()` and `TIERPTS` also live here; they are scoring logic, so leave them alone in a data refresh.
- `README.md`, `.nojekyll` (keeps Pages from running Jekyll).

## Current season
Y11S4 Operation Vital Signal (Dec 2026), 15-map ranked pool: Bank, Border, Calypso Casino, Chalet, Clubhouse,
Coastline, Consulate, Fortress, Kafe Dostoyevsky, Kanal, Lair, Nighthaven Labs, Oregon, Outback, Villa.
Ban data in `BANRATE`/`BANPCT` is from Y11S3.3 ranked (Plat+).

## Team
We're a Gold/Plat stack. Role names follow our team stratbook: Entry / Support / Flex on attack,
Anchor / Roamer / Flex on defense. Keep the `SLOTS` labels in those terms.

## Saved settings: don't break them
Each person's side, map, bans and "our mains" are saved in their browser's localStorage under the key
`"r6caller"` (see `save()` in `index.html`). Never rename that key or change the saved shape in a way old data
can't load, or everyone loses their settings.

## Updating for a new season
1. Research the official Ubisoft sources: patch notes and designer's notes (ban/pick rates, balance changes,
   new operators, the ranked map pool and any map reworks). Cite the season in the `data.js` header comment.
2. Update `data.js` only, in the existing format (same globals, same array/object shapes). New operators need
   an `OPS` entry, a `COUNTER` entry and, if relevant, places in `MAPS` site ops. Update `RISING` to this
   season's buffs, refresh `BANRATE`/`BANPCT`, and add/remove maps to match the pool.
3. Update the season name in the `data.js` header, the `<title>` in `index.html` and `README.md`.
4. Test that the page still loads: open `index.html` locally (or serve the folder) and check there are no console
   errors, each map/site renders, and a lineup is built for both sides.
5. Commit with a clear message (e.g. "Y12S1 meta: ...") and push to `main`. Check the live site after ~1 minute.

Never invent stats: if a number can't be found in an official or clearly cited source, say so instead of guessing.
