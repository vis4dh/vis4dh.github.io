// Render workshop locations on a coastline map, without country borders.
(async function () {
  const container = document.querySelector('.c-home');
  if (!container) return;

  try {
    const topology = await d3.json('assets/data/land-110m.json');
    const land = topojson.feature(topology, topology.objects.land);
    // Omit Antarctica and the central Pacific islands (Hawaii and Fiji).
    // Test whole polygons so coastlines remain intact, including at the date line.
    for (const feature of land.features) {
      feature.geometry.coordinates = feature.geometry.coordinates.filter(polygon => {
        const ring = polygon[0];
        const isAntarctic = ring.every(([, latitude]) => latitude <= -60);
        const isCentralPacificIsland = ring.every(([longitude, latitude]) =>
          latitude > -30 && latitude < 30 && (longitude < -140 || longitude > 170)
        );
        return !isAntarctic && !isCentralPacificIsland;
      });
    }
    const svg = d3.select(container.querySelector('.c-home__canvas'));
    const sketch = rough.svg(svg.node());
    const landClip = svg.append('defs').append('clipPath')
      .attr('id', 'home-map-land-clip')
      .append('path');
    const landFill = svg.append('g')
      .attr('class', 'c-home__land-fill')
      .attr('clip-path', 'url(#home-map-land-clip)')
      .attr('aria-hidden', 'true');
    const coastlines = svg.append('path').attr('class', 'c-home__land');
    const projection = d3.geoNaturalEarth1();
    const path = d3.geoPath(projection);
    const locationLabel = location => `${location.name} (${location.year}) — ${location.location}`;
    const markers = svg.append('g')
      .attr('class', 'c-home__locations')
      .selectAll('a')
      .data([...vis4dhLocations].reverse(), location => location.year)
      .join('a')
      .attr('class', 'c-home__location')
      .attr('href', location => location.url)
      .attr('target', location => location.url?.startsWith('https:') ? '_blank' : null)
      .attr('rel', location => location.url?.startsWith('https:') ? 'noopener' : null)
      .attr('role', location => location.url ? null : 'img')
      .attr('aria-label', locationLabel);

    markers.append('title').text(locationLabel);
    const markerCircles = markers.append('g')
      .attr('class', 'c-home__location-circle')
      .attr('aria-hidden', 'true');
    markerCircles.each(function (location) {
      this.appendChild(sketch.circle(0, 0, 10, {
        seed: location.year,
        stroke: '#000',
        strokeWidth: 1,
        roughness: 0.9,
        fill: '#000',
        fillStyle: 'hachure',
        fillWeight: 0.7,
        hachureGap: 2,
      }));
    });
    const markerLabels = markers.append('text')
      .attr('class', 'c-home__location-label')
      .classed('c-home__location-label--stuttgart', location => location.city === 'Stuttgart')
      .attr('x', 0)
      .attr('dominant-baseline', location => location.city === 'Vienna' ? 'hanging' : null)
      .attr('aria-hidden', 'true')
      .text(location => location.city);

    function render() {
      const { width, height } = container.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;

      const padding = Math.min(32, width * 0.04, height * 0.04);
      svg
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`);

      projection.fitExtent([
        [padding, padding],
        [width - padding, height - padding],
      ], land);
      const coastline = path(land);
      landClip.attr('d', coastline);
      coastlines.attr('d', coastline);
      // Clip the pencil-style hatching to the land, below clean coastlines and markers.
      landFill.node().replaceChildren(sketch.path(coastline, {
        seed: 1,
        stroke: 'none',
        fill: '#dddddd',
        fillStyle: 'hachure',
        fillWeight: 4,
        hachureGap: 7,
        hachureAngle: 70,
        roughness: 2,
        bowing: 1.8,
      }));

      const markerRadius = Math.max(3, Math.min(5, width / 240));
      markers.attr('transform', location => `translate(${projection(location.coordinates).join(',')})`);
      markerCircles.attr('transform', `scale(${markerRadius / 5})`);
      markerLabels.attr('y', location => location.city === 'Vienna' ? markerRadius : -markerRadius);
    }

    // Observe the available space, including changes caused by footer wrapping.
    const observer = new ResizeObserver(render);
    observer.observe(container);
    render();
  } catch (error) {
    container.querySelector('.c-home__map-status').hidden = false;
    console.error('Unable to render the world map.', error);
  }
})();
