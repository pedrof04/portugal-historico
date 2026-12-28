# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Interactive map of Portugal's territorial history (868 to today), mainland and overseas. Static React + Vite + Leaflet site, no backend.

## Commands

```bash
npm run dev          # http://localhost:5173
npm run build
npm test             # node --test: data consistency only, no UI tests
node --test --test-name-pattern="tradução"   # a single test, by name
npm run build:data   # regenerates public/data
```

There is no linter. UI changes have to be checked in a browser.

`build:data` caches its sources (about 135 MB) in `node_modules/.cache/mapa-historico`, so they are downloaded again after a clean install. If it fails midway it can leave broken files in `public/data`; restore them with git.

## Architecture

**A timeline moment joins three things.** `src/data/snapshots.js` lists the moments. Each one names a mainland border file (`continente`, several moments can share one) and an initial map view (`vista`). Overseas territories are not listed per moment: `territoriesAt(year, previousYear)` in `src/data/territories.js` works them out from each territory's date ranges, along with what was gained or lost since the previous moment. Adding a moment therefore changes the gains and losses of the next one too.

**Territory rules** (`territories.js`):
- `periods` are `[start, end[`: a territory lost in 1822 has end 1822 and shows as lost in the 1822 moment.
- `within` names the larger territory that later absorbs this one (Luanda in Angola), so the change is not shown as a loss.
- `at` draws a point, `shape` draws a polygon from `ultramar.geojson`; a territory can have both.

**`public/data` is generated. Never edit it by hand.** `scripts/build-data.mjs` builds the medieval borders by merging present-day municipalities (CAOP). To change a border, change the municipality lists in `buildSnapshots()` and run `build:data`.

**Translations.** Portuguese is the source language, in the data files. English lives in `src/data/en.js`, keyed by year and by territory id, except `lugares` and `areas` in `snapshots.js`, which carry `noteEn`/`nameEn` inline. Interface strings are in `src/i18n.js`. Any new moment, territory or note needs both languages or the tests fail.

## Pitfalls

- react-leaflet's `<GeoJSON>` reads `data` only on mount. `useGeoJson` returns `path` together with `data` so that `path` can be the `key`; using the year as the key shows the previous moment's border.
- Map colours are CSS classes in `src/index.css` (`.area`, `.ponto`, plus the status), not Leaflet options, so that they follow the theme. Leaflet applies `className` only on creation, so the status must be part of the `key`.
- On `<CircleMarker>`, pass `className` as a prop, not inside `pathOptions`, which is applied after creation. StrictMode mounts twice in development and hides this, so check map colours in the production build (`npm run build && npm run preview`).
- Markers in `lugares` use `pane="markerPane"`; otherwise the border polygon, which loads later, covers them.
- The dark map is a CSS filter over the light OpenStreetMap tiles. The 257px tile size and `mix-blend-mode: normal` hide seams at fractional zoom.
- The theme storage key (`tema`) is read both in `src/theme.js` and in an inline script in `index.html`, which prevents a flash of the wrong theme.

## Content

- Code comments, site text and test names are in Portuguese (Portugal); the README is in English.
- Historical dates need a source. The README lists the sources, the points where they disagree and the dates still unconfirmed: update it when changing dates, and keep its count of key moments right.
