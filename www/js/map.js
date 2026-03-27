// ════════════════════════════════════════════════
//  MAP
// ════════════════════════════════════════════════

function renderMap() {
  if (!mapInstance) {
    mapInstance = L.map('map', {
      zoomControl: true,
      attributionControl: false,
      maxZoom: 19
    });

    const streets = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OSM',
      className: 'dark-tile-filter'
    });

    const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: '© Esri Satellite'
    });

    const terrain = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: '© Esri Topo'
    });

    const baseMaps = {
      'Streets (Dark)': streets,
      'Satellite': satellite,
      'Terrain': terrain
    };

    streets.addTo(mapInstance);
    L.control.layers(baseMaps, null, { collapsed: true, position: 'topright' }).addTo(mapInstance);

    L.Control.geocoder({
      defaultMarkGeocode: false,
      position: 'topright',
      placeholder: 'Search location...',
      errorMessage: 'Location not found'
    })
    .on('markgeocode', function(e) {
      const bbox = e.geocode.bbox;
      const poly = L.polygon([
        bbox.getSouthEast(),
        bbox.getNorthEast(),
        bbox.getNorthWest(),
        bbox.getSouthWest()
      ]);
      mapInstance.fitBounds(poly.getBounds(), { padding: [20, 20] });
    })
    .addTo(mapInstance);
  }

  const allBounds = [];

  layersData.forEach(layer => {
    if (layer.leafletGroup.getLayers().length === 0) {
      populateLeafletGroup(layer);
    }

    if (layer.visible && !mapInstance.hasLayer(layer.leafletGroup)) {
      layer.leafletGroup.addTo(mapInstance);
    }

    if (layer.visible) {
      try {
        const b = layer.leafletGroup.getBounds();
        if (b.isValid()) allBounds.push(b);
      } catch(e) {}
    }
  });

  if (allBounds.length) {
    let combined = allBounds[0];
    allBounds.forEach(b => { combined = combined.extend(b); });
    mapInstance.fitBounds(combined, { padding: [20, 20] });
  }
}

function populateLeafletGroup(layerObj) {
  const features = layerObj.data.features;
  layerObj.featureLayers = [];

  features.forEach((feature, idx) => {
    const props = feature.properties || {};
    const fillColor = sanitizeCssColor(props.fill || props['fill-color'] || props.fillColor, '#3388ff');
    const strokeColor = sanitizeCssColor(props.stroke || props['stroke-color'] || props.strokeColor, '#3388ff');
    const fillOpacity = props['fill-opacity'] != null ? props['fill-opacity'] : (props.fillOpacity != null ? props.fillOpacity : 0.4);
    const strokeOpacity = props['stroke-opacity'] != null ? props['stroke-opacity'] : (props.strokeOpacity != null ? props.strokeOpacity : 1);
    const strokeWidth = props['stroke-width'] != null ? props['stroke-width'] : (props.strokeWidth != null ? props.strokeWidth : 2);

    const lLayer = L.geoJSON(feature, {
      style: {
        color: strokeColor,
        weight: strokeWidth,
        opacity: strokeOpacity,
        fillColor: fillColor,
        fillOpacity: fillOpacity
      },
      pointToLayer: (f, latlng) => L.circleMarker(latlng, {
        radius: 7,
        color: strokeColor,
        weight: 2,
        opacity: strokeOpacity,
        fillColor: fillColor,
        fillOpacity: fillOpacity
      })
    });

    lLayer.on('click', (e) => {
      L.DomEvent.stopPropagation(e);
      selectLayer(layerObj.id);
      selectFeature(idx);
    });

    layerObj.featureLayers.push(lLayer);
    lLayer.addTo(layerObj.leafletGroup);
  });
}

function refreshLayerStyle(idx) {
  const active = getActiveLayer();
  if (!active) return;

  const props = active.data.features[idx].properties || {};
  const fillColor = sanitizeCssColor(props.fill || props['fill-color'] || props.fillColor, '#3388ff');
  const strokeColor = sanitizeCssColor(props.stroke || props['stroke-color'] || props.strokeColor, '#3388ff');
  const fillOpacity = props['fill-opacity'] != null ? props['fill-opacity'] : (props.fillOpacity != null ? props.fillOpacity : 0.4);
  const strokeOpacity = props['stroke-opacity'] != null ? props['stroke-opacity'] : (props.strokeOpacity != null ? props.strokeOpacity : 1);
  const strokeWidth = props['stroke-width'] != null ? props['stroke-width'] : (props.strokeWidth != null ? props.strokeWidth : 2);
  const style = { color: strokeColor, weight: strokeWidth, opacity: strokeOpacity, fillColor, fillOpacity };

  const l = active.featureLayers[idx];
  if (!l) return;
  if (l.setStyle) {
    l.setStyle(style);
  } else if (l.eachLayer) {
    l.eachLayer(inner => { if (inner.setStyle) inner.setStyle(style); });
  }
}
