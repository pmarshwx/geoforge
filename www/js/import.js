// ════════════════════════════════════════════════
//  FILE / URL IMPORT
// ════════════════════════════════════════════════

function readFile(file) {
  const name = file.name;
  const ext = name.split('.').pop().toLowerCase();

  const reader = new FileReader();

  reader.onload = async e => {
    try {
      let geoData = null;

      if (ext === 'geojson' || ext === 'json') {
        geoData = JSON.parse(e.target.result);
      } else if (ext === 'kml') {
        const kml = new DOMParser().parseFromString(e.target.result, 'text/xml');
        geoData = toGeoJSON.kml(kml);
      } else if (ext === 'kmz') {
        const zip = await JSZip.loadAsync(e.target.result);
        const kmlFile = Object.keys(zip.files).find(f => f.endsWith('.kml'));
        if (!kmlFile) throw new Error('No KML file found in KMZ');
        const kmlText = await zip.files[kmlFile].async('string');
        const kml = new DOMParser().parseFromString(kmlText, 'text/xml');
        geoData = toGeoJSON.kml(kml);
      } else if (ext === 'zip') {
        geoData = await shp(e.target.result);
        if (Array.isArray(geoData)) {
          geoData = { type: 'FeatureCollection', features: geoData.flatMap(g => g.features) };
        }
      } else {
        throw new Error('Unsupported file extension');
      }

      if (!geoData || (!geoData.type && !geoData.features)) {
        throw new Error('Could not parse valid geographical data');
      }

      const normalizedData = (geoData.type === 'Feature')
        ? { type: 'FeatureCollection', features: [geoData] }
        : geoData;

      addLayer(name, normalizedData);
      showToast('Loaded: ' + name, 'success');
    } catch (err) {
      showToast('Error: ' + err.message, 'error');
      console.error(err);
    }
  };

  if (ext === 'kmz' || ext === 'zip') {
    reader.readAsArrayBuffer(file);
  } else {
    reader.readAsText(file);
  }
}

async function fetchFromUrl() {
  const urlInput = document.getElementById('urlInput');
  const url = urlInput.value.trim();
  if (!url) {
    showToast('Please enter a URL', 'error');
    return;
  }

  // FIX: only allow http/https to prevent javascript: and data: URI attacks
  let parsed;
  try {
    parsed = new URL(url);
  } catch(e) {
    showToast('Invalid URL', 'error');
    return;
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    showToast('Only http:// and https:// URLs are allowed', 'error');
    return;
  }

  const ext = url.split('?')[0].split('.').pop().toLowerCase();

  try {
    showToast('Fetching data...', 'success');
    const response = await fetch(url);
    if (!response.ok) throw new Error('HTTP error! status: ' + response.status);

    let geoData = null;

    if (ext === 'geojson' || ext === 'json' || (!['kml','kmz','zip'].includes(ext))) {
      geoData = await response.json();
    } else if (ext === 'kml') {
      const text = await response.text();
      const kml = new DOMParser().parseFromString(text, 'text/xml');
      geoData = toGeoJSON.kml(kml);
    } else if (ext === 'kmz') {
      const buffer = await response.arrayBuffer();
      const zip = await JSZip.loadAsync(buffer);
      const kmlFile = Object.keys(zip.files).find(f => f.endsWith('.kml'));
      if (!kmlFile) throw new Error('No KML file found in KMZ');
      const kmlText = await zip.files[kmlFile].async('string');
      const kml = new DOMParser().parseFromString(kmlText, 'text/xml');
      geoData = toGeoJSON.kml(kml);
    } else if (ext === 'zip') {
      const buffer = await response.arrayBuffer();
      geoData = await shp(buffer);
      if (Array.isArray(geoData)) {
        geoData = { type: 'FeatureCollection', features: geoData.flatMap(g => g.features) };
      }
    }

    if (!geoData || (!geoData.type && !geoData.features)) {
      throw new Error('Not valid geographical data');
    }

    const normalizedData = (geoData.type === 'Feature')
      ? { type: 'FeatureCollection', features: [geoData] }
      : geoData;

    let name = 'Remote Data';
    try {
      name = parsed.pathname.split('/').pop() || 'remote-data';
    } catch(e) {}

    addLayer(name, normalizedData);
    showToast('Data loaded from ' + (ext.toUpperCase() || 'URL'), 'success');
    urlInput.value = '';
  } catch (err) {
    showToast('Fetch failed: ' + err.message, 'error');
    console.error(err);
  }
}

// Wire up drop zone and file input events
window.addEventListener('DOMContentLoaded', () => {
  const dropZone = document.getElementById('dropZone');
  const fileInput = document.getElementById('fileInput');

  dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('active'); });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('active'));
  dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('active');
    const file = e.dataTransfer.files[0];
    if (file) readFile(file);
  });

  fileInput.addEventListener('change', e => {
    if (e.target.files[0]) readFile(e.target.files[0]);
  });

  document.getElementById('btnBrowse').addEventListener('click', () => fileInput.click());

  const urlInput = document.getElementById('urlInput');
  urlInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') fetchFromUrl();
  });

  document.getElementById('btnFetchUrl').addEventListener('click', fetchFromUrl);

  document.getElementById('exportFileNameInput').addEventListener('input', function() {
    baseFileName = this.value;
  });
});
