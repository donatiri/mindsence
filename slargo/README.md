# Slargo

The page mindsence.fr/slargo/: a static map of places that are free to enter, in Marseille, Brussels, Lisbon and Bologna. No build step, no server, no tracking, no outside map service.

- `data/places.json`, `data/places-bruxelles.json`, `data/places-lisbonne.json`, `data/places-bologne.json`: the places of each city. Edit these files to add or correct one.
- `text.js`: all words, in French, English, Italian and Portuguese.
- `config.js`: address that receives suggestions, and the cities: names, start position, limits, data files. A new city needs an entry here and its two data files, nothing else.
- `data/basemap.json`, `data/basemap-bruxelles.json`, `data/basemap-lisbonne.json`, `data/basemap-bologne.json`: the grey background maps, made from Overture Maps (release 2026-12-16).

A place needs `id`, `name`, `kind` (`green`, `square`, `sea`, `sport`, `culture`), `arr` (arrondissement, in Marseille) or `commune` (elsewhere), `lat`, `lon`. Ids are unique across all cities.
A `sport` place also needs `types`, a list of `fitness`, `petanque`, `pingpong`, `ball`, `skate`.
A `culture` place also needs `types`, a list of `museums`, `art`, `books`, `stage`, `sites`, `making`. Only a toy library may go without.
Any place may have `games`, a list of `chess`, `cards`, `board`. It then also shows under Games. `gamesNote` is a key of `notes` in `text.js`, `gamesSource` the link that confirms the game when `source` does not. The Games filter hides itself in a city without games.
Optional: `address`, `hours`, `note`, `source`, `private: true`, `market` (list of market days, 1 is Monday), `has` (list of `play`, `picnic`, `water`, `wc`, `dogs`, `garden`). In `hours`, `{1}` to `{7}` become Monday to Sunday and `{m1}` to `{m12}` January to December in each language.

Addresses: `#<id>` opens a place in Marseille, `#bruxelles` opens Brussels, `#bruxelles/<id>` a place there. Lisbon and Bologna work the same way with `#lisbonne` and `#bologne`.

To try it on a computer, run `python3 -m http.server` in this folder and open http://localhost:8000.
Opening `index.html` directly does not work, because the browser blocks the data files.

Sports places come from the City of Marseille's list of free-access equipment, OpenStreetMap and the national register of sports facilities (Data ES, equipements.sports.gouv.fr), December 2026. The parks and gardens also come from the City's park pages and the websites of the eight district town halls, and the shared gardens from the City's list and charter (June 2026).

In Brussels, parks come from gardens.brussels and the City's open data, sports places from the Region's inventory checked against OpenStreetMap and the City's list, squares from the Region's list of markets and visit.brussels, cultural places from their own sites, the Brussels Museums Council and biblio.brussels, December 2026.

In Lisbon, parks, viewpoints and sports places come from the City’s open data, checked against OpenStreetMap and lisboa.pt, basketball courts from the Lisbon basketball association (ablisboa.pt), squares from the City, visitlisboa.com and local media, cultural places from their own sites and the city libraries (blx.cm-lisboa.pt), December 2026.

In Bologna, parks and sports places come from the City’s open data (opendata.comune.bologna.it) and place pages, checked against OpenStreetMap, squares from the City and bolognawelcome.com, cultural places from the tourist office, the University museums, the city libraries (bibliotechebologna.it) and their own sites, December 2026.

Games come from city and commune pages, a 2015 report by the Brussels Region, library pages and local media, never from OpenStreetMap alone, January 2027.

Map data © OpenStreetMap contributors (ODbL) and Overture Maps Foundation. Map library: Leaflet (BSD-2).
