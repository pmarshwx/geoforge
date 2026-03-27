// ════════════════════════════════════════════════
//  STATE
// ════════════════════════════════════════════════
let layersData = []; // Array of { id, name, data, leafletGroup, visible, attributeMap, featureLayers }
let activeLayerId = null;
let mapInstance = null;
let selectedIdx = -1;
let baseFileName = 'export';
let featureFilterText = '';

function getActiveLayer() {
  return layersData.find(l => l.id === activeLayerId);
}

function getExportData() {
  const mergeToggle = document.getElementById('mergeLayersToggle');
  const shouldMerge = mergeToggle && mergeToggle.checked;

  if (shouldMerge) {
    const visibleLayers = layersData.filter(l => l.visible);
    if (visibleLayers.length === 0) {
      showToast('No visible layers to export', 'error');
      return null;
    }

    const mergedFeatures = [];
    const mergedAttrMap = {};
    visibleLayers.forEach(l => {
      mergedFeatures.push(...l.data.features);
      Object.assign(mergedAttrMap, l.attributeMap);
    });

    const active = getActiveLayer();
    if (active) Object.assign(mergedAttrMap, active.attributeMap);

    return { features: mergedFeatures, attributeMap: mergedAttrMap };
  } else {
    const active = getActiveLayer();
    if (!active) {
      showToast('No active layer to export', 'error');
      return null;
    }
    return { features: active.data.features, attributeMap: active.attributeMap };
  }
}
