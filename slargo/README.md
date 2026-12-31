# Slargo

The page mindsence.fr/slargo/: a static map of places in Marseille that are free to enter. No build step, no server, no tracking, no outside map service.

- `data/places.json`: the places. Edit this file to add or correct one.
- `text.js`: all words, in French, English and Italian.
- `config.js`: address that receives suggestions, map start position.
- `data/basemap.json`: the grey background map, made from Overture Maps (release 2026-12-16).

A place needs `id`, `name`, `kind` (`green`, `square`, `sea`, `indoor`), `arr` (arrondissement), `lat`, `lon`.
Optional: `address`, `hours`, `note`, `source`, `private: true`. In `hours`, `{1}` to `{7}` become Monday to Sunday in each language.

To try it on a computer, run `python3 -m http.server` in this folder and open http://localhost:8000.
Opening `index.html` directly does not work, because the browser blocks the data files.

Map data © OpenStreetMap contributors (ODbL) and Overture Maps Foundation. Map library: Leaflet (BSD-2).
