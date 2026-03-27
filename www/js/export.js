// ════════════════════════════════════════════════
//  KML / KMZ / GEOJSON / SHAPEFILE EXPORT
// ════════════════════════════════════════════════

function geojsonColorToKML(hex) {
  if (!hex || !hex.startsWith('#')) return 'ff0000ff';
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
  if (hex.length === 6) {
    return 'ff' + hex[4]+hex[5] + hex[2]+hex[3] + hex[0]+hex[1];
  }
  if (hex.length === 8) {
    const a = Math.round(parseInt(hex.slice(0,2), 16)).toString(16).padStart(2,'0');
    const r = hex.slice(2,4), g = hex.slice(4,6), b = hex.slice(6,8);
    return a + b + g + r;
  }
  return 'ff0000ff';
}

function opacityToKMLAlpha(opacity) {
  const a = Math.round(Math.min(1, Math.max(0, parseFloat(opacity || 1))) * 255);
  return a.toString(16).padStart(2,'0');
}

function colorWithOpacity(hex, opacity) {
  if (!hex || !hex.startsWith('#')) return 'ff0000ff';
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
  const alpha = opacityToKMLAlpha(opacity);
  const r = hex.slice(0,2), g = hex.slice(2,4), b = hex.slice(4,6);
  return alpha + b + g + r;
}

function buildKML() {
  const exportData = getExportData();
  if (!exportData) return '';

  const features = exportData.features;
  const attrMap = exportData.attributeMap;

  const styleMap = {};
  const styleLines = [];
  let styleIdx = 0;

  features.forEach(f => {
    const p = f.properties || {};
    const fillColor = p.fill || p.fillColor || p['fill-color'] || '#88aaff';
    const strokeColor = p.stroke || p.strokeColor || p['stroke-color'] || '#0055ff';
    const fillOpacity = p['fill-opacity'] != null ? p['fill-opacity'] : (p.fillOpacity != null ? p.fillOpacity : 0.5);
    const strokeOpacity = p['stroke-opacity'] != null ? p['stroke-opacity'] : (p.strokeOpacity != null ? p.strokeOpacity : 1);
    const strokeWidth = p['stroke-width'] != null ? p['stroke-width'] : (p.strokeWidth != null ? p.strokeWidth : 2);

    const key = `${fillColor}|${strokeColor}|${fillOpacity}|${strokeOpacity}|${strokeWidth}`;
    if (!styleMap[key]) {
      const sid = 'style_' + (styleIdx++);
      styleMap[key] = sid;
      styleLines.push(`
  <Style id="${sid}">
    <LineStyle>
      <color>${colorWithOpacity(strokeColor, strokeOpacity)}</color>
      <width>${strokeWidth}</width>
    </LineStyle>
    <PolyStyle>
      <color>${colorWithOpacity(fillColor, fillOpacity)}</color>
      <fill>1</fill>
      <outline>1</outline>
    </PolyStyle>
    <IconStyle>
      <color>${colorWithOpacity(fillColor, fillOpacity)}</color>
      <scale>1.0</scale>
    </IconStyle>
  </Style>`);
    }
  });

  const placemarks = features.map((f, fi) => {
    const p = f.properties || {};
    const fillColor = p.fill || p.fillColor || p['fill-color'] || '#88aaff';
    const strokeColor = p.stroke || p.strokeColor || p['stroke-color'] || '#0055ff';
    const fillOpacity = p['fill-opacity'] != null ? p['fill-opacity'] : (p.fillOpacity != null ? p.fillOpacity : 0.5);
    const strokeOpacity = p['stroke-opacity'] != null ? p['stroke-opacity'] : (p.strokeOpacity != null ? p.strokeOpacity : 1);
    const strokeWidth = p['stroke-width'] != null ? p['stroke-width'] : (p.strokeWidth != null ? p.strokeWidth : 2);
    const key = `${fillColor}|${strokeColor}|${fillOpacity}|${strokeOpacity}|${strokeWidth}`;
    const styleId = styleMap[key];

    const name = p.LABEL2 || p.name || p.NAME || p.label || p.LABEL || ('Feature ' + (fi+1));

    const extData = Object.entries(p).map(([k, v]) => {
      const renamed = attrMap[k] || k;
      return `      <Data name="${escapeXml(renamed)}"><value>${escapeXml(String(v))}</value></Data>`;
    }).join('\n');

    const descRows = Object.entries(p).map(([k,v]) => {
      const renamed = attrMap[k] || k;
      return `<tr><td><b>${escapeHtml(renamed)}</b></td><td>${escapeHtml(String(v))}</td></tr>`;
    }).join('');
    const desc = `<![CDATA[<table>${descRows}</table>]]>`;

    const geomKml = geomToKML(f.geometry);
    if (!geomKml) return '';

    return `  <Placemark>
    <name>${escapeXml(String(name))}</name>
    <description>${desc}</description>
    <styleUrl>#${styleId}</styleUrl>
    <ExtendedData>
${extData}
    </ExtendedData>
    ${geomKml}
  </Placemark>`;
  }).filter(Boolean).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
<Document>
  <name>${escapeXml(baseFileName)}</name>
${styleLines.join('\n')}
${placemarks}
</Document>
</kml>`;
}

function geomToKML(geometry) {
  if (!geometry) return '';
  switch (geometry.type) {
    case 'Point': return `<Point><coordinates>${geometry.coordinates[0]},${geometry.coordinates[1]},0</coordinates></Point>`;
    case 'MultiPoint': return geometry.coordinates.map(c => `<Point><coordinates>${c[0]},${c[1]},0</coordinates></Point>`).join('\n    ');
    case 'LineString': return `<LineString><coordinates>${geometry.coordinates.map(c => `${c[0]},${c[1]},0`).join(' ')}</coordinates></LineString>`;
    case 'MultiLineString': return `<MultiGeometry>${geometry.coordinates.map(c => `<LineString><coordinates>${c.map(p=>`${p[0]},${p[1]},0`).join(' ')}</coordinates></LineString>`).join('\n')}</MultiGeometry>`;
    case 'Polygon': return polygonToKML(geometry.coordinates);
    case 'MultiPolygon': return `<MultiGeometry>${geometry.coordinates.map(c => polygonToKML(c)).join('\n')}</MultiGeometry>`;
    case 'GeometryCollection': {
      const inner = (geometry.geometries||[]).map(g => geomToKML(g)).filter(Boolean).join('\n');
      return `<MultiGeometry>${inner}</MultiGeometry>`;
    }
    default: return '';
  }
}

function polygonToKML(rings) {
  const outer = rings[0];
  const inner = rings.slice(1);
  let xml = '<Polygon><outerBoundaryIs><LinearRing><coordinates>';
  xml += outer.map(c => `${c[0]},${c[1]},0`).join(' ');
  xml += '</coordinates></LinearRing></outerBoundaryIs>';
  inner.forEach(ring => {
    xml += '<innerBoundaryIs><LinearRing><coordinates>';
    xml += ring.map(c => `${c[0]},${c[1]},0`).join(' ');
    xml += '</coordinates></LinearRing></innerBoundaryIs>';
  });
  xml += '</Polygon>';
  return xml;
}

async function exportKML() {
  if (layersData.length === 0) return;
  try {
    const kml = buildKML();
    download(kml, baseFileName + '.kml', 'application/vnd.google-earth.kml+xml');
    showToast('KML exported successfully', 'success');
  } catch(e) {
    showToast('Export failed: ' + e.message, 'error');
  }
}

async function exportKMZ() {
  if (layersData.length === 0) return;
  try {
    const kml = buildKML();
    const zip = new JSZip();
    zip.file('doc.kml', kml);
    const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
    downloadBlob(blob, baseFileName + '.kmz');
    showToast('KMZ exported successfully', 'success');
  } catch(e) {
    showToast('Export failed: ' + e.message, 'error');
  }
}

async function exportGeoJSON() {
  const exportData = getExportData();
  if (!exportData) return;

  try {
    const features = exportData.features.map(f => {
      const newProps = {};
      Object.entries(f.properties || {}).forEach(([k, v]) => {
        const renamed = exportData.attributeMap[k] || k;
        newProps[renamed] = v;
      });
      return { ...f, properties: newProps };
    });

    const collection = { type: 'FeatureCollection', features: features };
    const json = JSON.stringify(collection, null, 2);
    download(json, baseFileName + '.geojson', 'application/geo+json');
    showToast('GeoJSON exported successfully', 'success');
  } catch(e) {
    showToast('Export failed: ' + e.message, 'error');
  }
}

// ── Shapefile Export ──────────────────────────────

async function exportShapefile() {
  const exportData = getExportData();
  if (!exportData) return;

  try {
    const features = exportData.features;
    if (features.length === 0) { showToast('No features to export', 'error'); return; }

    const geomTypes = features.map(f => f.geometry ? f.geometry.type : 'Unknown');
    const hasPolygon = geomTypes.some(t => t.includes('Polygon'));
    const hasLine = geomTypes.some(t => t.includes('Line') || t.includes('String'));
    const hasPoint = geomTypes.some(t => t.includes('Point'));

    let shapeType = 5;
    if (!hasPolygon && hasLine) shapeType = 3;
    else if (!hasPolygon && !hasLine && hasPoint) shapeType = 1;

    const records = features.map(f => flattenGeometry(f.geometry, shapeType));
    const allKeys = collectKeys(features);
    const fields = buildDbfFields(allKeys, features, exportData.attributeMap);

    const shpBuf = buildShp(records, shapeType);
    const shxBuf = buildShx(records, shapeType);
    const dbfBuf = buildDbf(fields, features);
    const prjContent = 'GEOGCS["GCS_WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PRIMEM["Greenwich",0.0],UNIT["Degree",0.0174532925199433]]';

    const zip = new JSZip();
    zip.file(baseFileName + '.shp', shpBuf);
    zip.file(baseFileName + '.shx', shxBuf);
    zip.file(baseFileName + '.dbf', dbfBuf);
    zip.file(baseFileName + '.prj', prjContent);
    const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
    downloadBlob(blob, baseFileName + '_shapefile.zip');
    showToast('Shapefile exported successfully', 'success');
  } catch(e) {
    console.error(e);
    showToast('Shapefile export failed: ' + e.message, 'error');
  }
}

function flattenGeometry(geometry, shapeType) {
  if (!geometry) return { isNull: true, parts: [], points: [], bbox: [0,0,0,0] };
  if ((geometry.type === 'GeometryCollection' && (!geometry.geometries || geometry.geometries.length === 0)) ||
      (['MultiPolygon','MultiLineString','MultiPoint'].includes(geometry.type) && (!geometry.coordinates || geometry.coordinates.length === 0)) ||
      (['Polygon','LineString'].includes(geometry.type) && (!geometry.coordinates || geometry.coordinates.length === 0))) {
    return { isNull: true, parts: [], points: [], bbox: [0,0,0,0] };
  }
  const parts = [];
  const pts = [];

  function addRing(ring) { parts.push(pts.length); ring.forEach(c => pts.push([c[0], c[1]])); }
  function addLine(line) { parts.push(pts.length); line.forEach(c => pts.push([c[0], c[1]])); }

  switch (geometry.type) {
    case 'Polygon': geometry.coordinates.forEach(addRing); break;
    case 'MultiPolygon': geometry.coordinates.forEach(poly => poly.forEach(addRing)); break;
    case 'LineString': addLine(geometry.coordinates); break;
    case 'MultiLineString': geometry.coordinates.forEach(addLine); break;
    case 'Point': pts.push([geometry.coordinates[0], geometry.coordinates[1]]); break;
    case 'MultiPoint': geometry.coordinates.forEach(c => pts.push([c[0], c[1]])); break;
  }

  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const bbox = pts.length ? [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] : [0,0,0,0];
  return { parts, points: pts, bbox };
}

function buildShp(records, shapeType) {
  const recordBytesList = records.map(r => calcShapeBytes(r, shapeType));
  const fileLength = 50 + records.reduce((s, r, i) => s + 8 + recordBytesList[i] / 2, 0);

  const buf = new ArrayBuffer(fileLength * 2);
  const view = new DataView(buf);
  let offset = 0;

  setInt32BE(view, 0, 9994);
  setInt32BE(view, 24, fileLength);
  setInt32LE(view, 28, 1000);
  setInt32LE(view, 32, shapeType);

  const allX = records.flatMap(r => r.bbox.length ? [r.bbox[0], r.bbox[2]] : []);
  const allY = records.flatMap(r => r.bbox.length ? [r.bbox[1], r.bbox[3]] : []);
  const globalBbox = allX.length ? [Math.min(...allX), Math.min(...allY), Math.max(...allX), Math.max(...allY)] : [0,0,0,0];
  setFloat64LE(view, 36, globalBbox[0]);
  setFloat64LE(view, 44, globalBbox[1]);
  setFloat64LE(view, 52, globalBbox[2]);
  setFloat64LE(view, 60, globalBbox[3]);
  offset = 100;

  records.forEach((r, i) => {
    const contentLen = recordBytesList[i] / 2;
    setInt32BE(view, offset, i + 1);
    setInt32BE(view, offset + 4, contentLen);
    offset += 8;
    writeShapeRecord(view, offset, r, shapeType);
    offset += recordBytesList[i];
  });

  return buf;
}

function calcShapeBytes(record, shapeType) {
  if (record.isNull) return 4;
  if (shapeType === 1) return 20;
  const np = record.parts.length, nv = record.points.length;
  return 4 + 32 + 4 + 4 + np * 4 + nv * 16;
}

function writeShapeRecord(view, off, record, shapeType) {
  if (record.isNull) { setInt32LE(view, off, 0); return; }
  setInt32LE(view, off, shapeType); off += 4;
  if (shapeType === 1) {
    const p = record.points[0] || [0,0];
    setFloat64LE(view, off, p[0]); off += 8;
    setFloat64LE(view, off, p[1]);
    return;
  }
  setFloat64LE(view, off, record.bbox[0]); off += 8;
  setFloat64LE(view, off, record.bbox[1]); off += 8;
  setFloat64LE(view, off, record.bbox[2]); off += 8;
  setFloat64LE(view, off, record.bbox[3]); off += 8;
  setInt32LE(view, off, record.parts.length); off += 4;
  setInt32LE(view, off, record.points.length); off += 4;
  record.parts.forEach(p => { setInt32LE(view, off, p); off += 4; });
  record.points.forEach(pt => {
    setFloat64LE(view, off, pt[0]); off += 8;
    setFloat64LE(view, off, pt[1]); off += 8;
  });
}

function buildShx(records, shapeType) {
  const fileLength = 50 + records.length * 4;
  const buf = new ArrayBuffer(fileLength * 2);
  const view = new DataView(buf);
  setInt32BE(view, 0, 9994);
  setInt32BE(view, 24, fileLength);
  setInt32LE(view, 28, 1000);
  setInt32LE(view, 32, shapeType);
  let offset = 100;
  let curOff = 50;
  records.forEach(r => {
    const contentLen = calcShapeBytes(r, shapeType) / 2;
    setInt32BE(view, offset, curOff);
    setInt32BE(view, offset + 4, contentLen);
    offset += 8;
    curOff += 4 + contentLen;
  });
  return buf;
}

function buildDbfFields(allKeys, features, attrMap) {
  attrMap = attrMap || {};
  return allKeys.map(k => {
    const vals = features.map(f => f.properties && f.properties[k] != null ? f.properties[k] : null).filter(v => v !== null);
    let type = 'C', length = 254;
    if (vals.length > 0) {
      if (vals.every(v => typeof v === 'number' && Number.isInteger(v))) {
        type = 'N'; length = 12;
      } else if (vals.every(v => typeof v === 'number')) {
        type = 'N'; length = 18;
      }
    }
    const targetName = attrMap[k] || k;
    const name = targetName.substring(0, 10).toUpperCase().replace(/[^A-Z0-9_]/g, '_');
    return { name, type, length, decimals: type === 'N' && !vals.every(v => Number.isInteger(v)) ? 6 : 0, origKey: k };
  });
}

function buildDbf(fields, features) {
  const headerSize = 32 + fields.length * 32 + 1;
  const recSize = 1 + fields.reduce((s, f) => s + f.length, 0);
  const totalSize = headerSize + features.length * recSize + 1;

  const buf = new ArrayBuffer(totalSize);
  const view = new DataView(buf);
  const now = new Date();

  view.setUint8(0, 3);
  view.setUint8(1, now.getFullYear() - 1900);
  view.setUint8(2, now.getMonth() + 1);
  view.setUint8(3, now.getDate());
  setInt32LE(view, 4, features.length);
  view.setUint16(8, headerSize, true);
  view.setUint16(10, recSize, true);

  let off = 32;
  const enc = new TextEncoder();
  fields.forEach(f => {
    const nameBytes = enc.encode(f.name.padEnd(11, '\0').substring(0, 11));
    for (let i = 0; i < 11; i++) view.setUint8(off + i, nameBytes[i] || 0);
    view.setUint8(off + 11, f.type.charCodeAt(0));
    view.setUint8(off + 16, f.length);
    view.setUint8(off + 17, f.decimals);
    off += 32;
  });
  view.setUint8(off++, 0x0D);

  features.forEach(feature => {
    view.setUint8(off++, 0x20);
    const props = feature.properties || {};
    fields.forEach(f => {
      const val = props[f.origKey];
      let str = val != null ? String(val) : '';
      if (f.type === 'N') {
        str = str.padStart(f.length, ' ').substring(0, f.length);
      } else {
        str = str.padEnd(f.length, ' ').substring(0, f.length);
      }
      const bytes = enc.encode(str);
      for (let i = 0; i < f.length; i++) view.setUint8(off + i, bytes[i] || 0x20);
      off += f.length;
    });
  });

  view.setUint8(off, 0x1A);
  return buf;
}

// DataView helpers
function setInt32BE(view, off, val) { view.setInt32(off, val, false); }
function setInt32LE(view, off, val) { view.setInt32(off, val, true); }
function setFloat64LE(view, off, val) { view.setFloat64(off, val, true); }

// Wire up export button events
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btnKml').addEventListener('click', exportKML);
  document.getElementById('btnKmz').addEventListener('click', exportKMZ);
  document.getElementById('btnShp').addEventListener('click', exportShapefile);
  document.getElementById('btnGeoJson').addEventListener('click', exportGeoJSON);
  document.getElementById('attrApplyBtn').addEventListener('click', applyAttributeRenames);
  document.getElementById('featureSearch').addEventListener('input', function() {
    onFeatureSearch(this.value);
  });
});
