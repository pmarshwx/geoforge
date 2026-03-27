// ════════════════════════════════════════════════
//  LAYER MANAGEMENT
// ════════════════════════════════════════════════

function addLayer(name, data) {
  const layer = {
    id: 'layer_' + Date.now(),
    name: name,
    data: data,
    visible: true,
    attributeMap: {},
    leafletGroup: L.featureGroup(),
    featureLayers: []
  };

  const keys = collectKeys(data.features);
  keys.forEach(k => { layer.attributeMap[k] = k; });

  layersData.push(layer);
  activeLayerId = layer.id;

  initUI();
  renderMap();
  updateLayersManager();
}

function updateLayersManager() {
  const list = document.getElementById('layersList');
  list.innerHTML = '';

  layersData.forEach(layer => {
    const item = document.createElement('div');
    item.className = 'layer-item' + (layer.id === activeLayerId ? ' active' : '');
    item.addEventListener('click', () => selectLayer(layer.id));

    const nameEl = document.createElement('div');
    nameEl.className = 'layer-item-name';
    nameEl.textContent = layer.name;

    const actions = document.createElement('div');
    actions.className = 'layer-actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'layer-action-btn' + (layer.visible ? '' : ' toggle-off');
    toggleBtn.innerHTML = layer.visible ? '👁️' : '👁️‍🗨️';
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLayerVisibility(layer.id);
    });

    const removeBtn = document.createElement('button');
    removeBtn.className = 'layer-action-btn btn-remove';
    removeBtn.innerHTML = '🗑️';
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeLayer(layer.id);
    });

    actions.appendChild(toggleBtn);
    actions.appendChild(removeBtn);
    item.appendChild(nameEl);
    item.appendChild(actions);
    list.appendChild(item);
  });

  const active = getActiveLayer();
  document.getElementById('activeLayerName').textContent = active ? active.name : 'NONE';

  if (active) {
    const name = active.name.replace(/\.(geojson|json)$/i, '');
    baseFileName = name;
    const nameInput = document.getElementById('exportFileNameInput');
    if (nameInput) nameInput.value = name;
  }
}

function selectLayer(id) {
  activeLayerId = id;
  selectedIdx = -1;
  featureFilterText = '';
  const searchInput = document.getElementById('featureSearch');
  if (searchInput) searchInput.value = '';

  updateLayersManager();
  renderFeatureList();
  updateFeatureStats();
  updateAttributeManager();
  renderPropsPanel(-1);
}

function toggleLayerVisibility(id) {
  const layer = layersData.find(l => l.id === id);
  if (!layer) return;
  layer.visible = !layer.visible;

  if (layer.visible) {
    mapInstance.addLayer(layer.leafletGroup);
  } else {
    mapInstance.removeLayer(layer.leafletGroup);
  }
  updateLayersManager();
}

function removeLayer(id) {
  const idx = layersData.findIndex(l => l.id === id);
  if (idx === -1) return;

  const layer = layersData[idx];
  mapInstance.removeLayer(layer.leafletGroup);
  layersData.splice(idx, 1);

  if (activeLayerId === id) {
    activeLayerId = layersData.length > 0 ? layersData[0].id : null;
    selectedIdx = -1;
  }

  if (layersData.length === 0) {
    document.getElementById('mainGrid').style.display = 'none';
    document.getElementById('exportSection').style.display = 'none';
  } else {
    updateLayersManager();
    renderFeatureList();
    renderPropsPanel(-1);
  }
}

function initUI() {
  const active = getActiveLayer();
  if (!active) return;

  document.getElementById('mainGrid').style.display = 'grid';
  document.getElementById('exportSection').style.display = '';
  document.getElementById('btnKml').disabled = false;
  document.getElementById('btnKmz').disabled = false;
  document.getElementById('btnShp').disabled = false;
  document.getElementById('btnGeoJson').disabled = false;

  const count = active.data.features.length;
  document.getElementById('featureCount').textContent = count + ' feature' + (count !== 1 ? 's' : '');

  renderFeatureList();
  updateFeatureStats();
  updateAttributeManager();
}
