# World map data

`land-110m.json` is the land-only TopoJSON dataset from
[world-atlas 2.0.2](https://github.com/topojson/world-atlas/tree/v2.0.2),
derived from [Natural Earth](https://www.naturalearthdata.com/) at 1:110 million scale.
It contains coastlines without political borders. Natural Earth data is public domain;
the world-atlas package license is included in `world-atlas.LICENSE`.

Source: https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-110m.json

The map uses locally bundled D3 7.9.0 and TopoJSON Client 3.1.0 in `assets/vendor/`,
with their licenses alongside the JavaScript files. D3's `geoNaturalEarth1` implements
the Natural Earth projection.

Land hatching and location markers use locally bundled [Rough.js 4.6.6](https://roughjs.com/) in
`assets/vendor/roughjs/`, with its MIT license alongside the script. Each circle uses
its edition's year as a random seed so the hand-drawn pattern stays stable on resize.
Coastlines use clean D3 paths. Light-gray, seeded hatching is clipped to the same land
geometry and drawn underneath the coastline, black city markers, and city labels.

The Home map excludes Antarctica and its offshore islands by omitting land polygons
entirely south of 60°S before fitting the projection. It also omits the central Pacific
islands (Hawaii and Fiji), so they do not affect the map's bounds and centering.
New Zealand and islands near the continents remain. The source dataset is unchanged.

## Workshop locations

`js/workshop-locations.js` stores the ten workshop locations with city-center
coordinates in `[longitude, latitude]` order. They were geocoded on 11 December 2026
using the [Open-Meteo geocoding API](https://open-meteo.com/en/docs/geocoding-api),
which uses [GeoNames](https://www.geonames.org/) data under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
City queries were restricted to the corresponding country. The returned GeoNames IDs
are 2825297 (Stuttgart), 2761369 (Vienna), 2158177 (Melbourne), 4544349 (Oklahoma City),
4335045 (New Orleans), 5780993 (Salt Lake City), 6173331 (Vancouver), 2950159 (Berlin),
5308655 (Phoenix), and 4347778 (Baltimore).

Online and hybrid editions use their listed host city's coordinates. The map includes
GeoNames attribution; no geocoding requests are made when someone visits the site.
