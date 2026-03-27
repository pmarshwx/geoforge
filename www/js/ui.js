// ════════════════════════════════════════════════
//  UI — Feature List, Properties Panel, Attr Manager
// ════════════════════════════════════════════════

function onFeatureSearch(val) {
  featureFilterText = val.toLowerCase();
  renderFeatureList();
}

function updateFeatureStats() {
  const active = getActiveLayer();
  const container = document.getElementById('featureStats');
  if (!active || !container) return;

  const counts = { point: 0, line: 0, poly: 0 };
  active.data.features.forEach(f => {
    const type = f.geometry ? f.geometry.type : '';
    if (type.includes('Point')) counts.point++;
    else if (type.includes('Line') || type.includes('String')) counts.line++;
    else if (type.includes('Polygon')) counts.poly++;
  });

  container.innerHTML = `
    <div class="stat-badge">Points: <b>${counts.point}</b></div>
    <div class="stat-badge">Lines: <b>${counts.line}</b></div>
    <div class="stat-badge">Polygons: <b>${counts.poly}</b></div>
  `;
}

function updateAttributeManager() {
  const active = getActiveLayer();
  const list = document.getElementById('attrList');
  if (!active || !list) return;

  const keys = Object.keys(active.attributeMap);
  list.innerHTML = '';

  keys.forEach(k => {
    const item = document.createElement('div');
    item.className = 'attr-item';
    item.innerHTML = `
      <div class="attr-label" title="${escapeHtml(k)}">${escapeHtml(k)}</div>
      <input type="text" class="attr-input" data-key="${escapeHtml(k)}" value="${escapeHtml(active.attributeMap[k])}">
    `;
    list.appendChild(item);
  });
}

function applyAttributeRenames() {
  const active = getActiveLayer();
  if (!active) return;

  const inputs = document.querySelectorAll('#attrList .attr-input');
  inputs.forEach(input => {
    const originalKey = input.dataset.key;
    const newKey = input.value.trim() || originalKey;
    active.attributeMap[originalKey] = newKey;
  });

  showToast('Attribute renames applied', 'success');
  renderPropsPanel(selectedIdx);
}

function renderFeatureList() {
  const active = getActiveLayer();
  const list = document.getElementById('featureList');
  list.innerHTML = '';

  if (!active) return;

  let shownCount = 0;

  active.data.features.forEach((feature, idx) => {
    const props = feature.properties || {};
    const label = props.LABEL2 || props.name || props.NAME || props.label || props.LABEL || ('Feature ' + (idx + 1));

    let matches = true;
    if (featureFilterText) {
      if (featureFilterText.includes('=')) {
        // Complex Multi-Property Filter (key=val1,val2;key2=val3)
        const segments = featureFilterText.split(';').filter(s => s.trim().length > 0);
        for (const segment of segments) {
          if (!segment.includes('=')) continue;
          const [searchKey, searchValuesRaw] = segment.split('=').map(s => s.trim().toLowerCase());
          if (!searchKey || !searchValuesRaw) { matches = false; break; }
          const targetValues = searchValuesRaw.split(',').map(v => v.trim()).filter(v => v.length > 0);
          const originalKey = Object.keys(active.attributeMap).find(k =>
            k.toLowerCase() === searchKey ||
            (active.attributeMap[k] && active.attributeMap[k].toLowerCase() === searchKey)
          );
          if (!originalKey) { matches = false; break; }
          const propValue = String(props[originalKey] || '').toLowerCase();
          if (!targetValues.includes(propValue)) { matches = false; break; }
        }
      } else {
        // Fuzzy Search
        const matchLabel = String(label).toLowerCase().includes(featureFilterText);
        const matchProps = Object.values(props).some(v => String(v).toLowerCase().includes(featureFilterText));
        matches = matchLabel || matchProps;
      }
    }

    const l = active.featureLayers[idx];
    if (l) {
      if (matches) {
        if (!active.leafletGroup.hasLayer(l)) active.leafletGroup.addLayer(l);
      } else {
        if (active.leafletGroup.hasLayer(l)) active.leafletGroup.removeLayer(l);
      }
    }

    if (!matches) return;

    shownCount++;
    // FIX: sanitize fillColor before injecting into style attribute (CSS injection prevention)
    const fillColor = sanitizeCssColor(props.fill || props.fillColor || props['fill-color'], '#888888');
    const geomType = feature.geometry ? feature.geometry.type : 'Unknown';

    const item = document.createElement('div');
    item.className = 'feature-item' + (idx === selectedIdx ? ' selected' : '');
    item.dataset.idx = idx;
    item.innerHTML = `
      <div class="f-dot" style="background:${fillColor}"></div>
      <div class="f-label">${escapeHtml(String(label))}</div>
      <div class="f-geo">${escapeHtml(geomType.replace('Multi', 'M'))}</div>
    `;
    item.addEventListener('click', () => selectFeature(idx));
    list.appendChild(item);
  });

  if (shownCount === 0 && active.data.features.length > 0) {
    list.innerHTML = '<div class="empty-state"><p>No features match your search</p></div>';
  }
}

function isColorKey(k, v) {
  return (k === 'stroke' || k === 'fill' || k.toLowerCase().includes('color')) &&
         /^#[0-9a-f]{3,8}$/i.test(String(v));
}

function selectFeature(idx) {
  selectedIdx = idx;
  const active = getActiveLayer();
  if (!active) return;

  document.querySelectorAll('.feature-item').forEach(el => {
    el.classList.toggle('selected', parseInt(el.dataset.idx) === idx);
  });

  renderPropsPanel(idx);

  try {
    const l = active.featureLayers[idx];
    if (l && l.getBounds) {
      const b = l.getBounds();
      if (b.isValid()) mapInstance.fitBounds(b, { padding: [40, 40] });
    } else if (l && l.getLatLng) {
      mapInstance.setView(l.getLatLng(), 14);
    }
  } catch(e) {}
}

function renderPropsPanel(idx) {
  if (idx === -1) {
    document.getElementById('propsContent').innerHTML = '<div class="empty-state"><p>Click a feature on the map or in the list to inspect its properties</p></div>';
    document.getElementById('selectedLabel').textContent = '';
    return;
  }

  const active = getActiveLayer();
  if (!active) return;

  const props = (active.data.features[idx].properties) || {};
  const label = props.LABEL2 || props.name || props.label || ('Feature ' + (idx + 1));
  document.getElementById('selectedLabel').textContent = label;

  const entries = Object.entries(props);
  if (entries.length === 0) {
    document.getElementById('propsContent').innerHTML = '<div class="empty-state"><p>No properties</p></div>';
    return;
  }

  const table = document.createElement('table');
  table.className = 'props-table';

  entries.forEach(([k, v]) => {
    const tr = document.createElement('tr');
    const tdKey = document.createElement('td');
    tdKey.textContent = active.attributeMap[k] || k;
    const tdVal = document.createElement('td');

    if (isColorKey(k, v)) {
      tdVal.appendChild(buildColorCell(idx, k, String(v)));
    } else {
      tdVal.style.color = 'var(--accent3)';
      tdVal.style.fontFamily = "'JetBrains Mono', monospace";
      tdVal.style.fontSize = '11.5px';
      tdVal.textContent = String(v);
    }

    tr.appendChild(tdKey);
    tr.appendChild(tdVal);
    table.appendChild(tr);
  });

  document.getElementById('propsContent').innerHTML = '';
  document.getElementById('propsContent').appendChild(table);
}

function buildColorCell(featureIdx, propKey, currentColor) {
  const wrap = document.createElement('div');

  function renderCollapsed(color) {
    wrap.innerHTML = '';
    const cell = document.createElement('div');
    cell.className = 'color-cell';

    const swatch = document.createElement('span');
    swatch.className = 'color-swatch';
    swatch.style.background = sanitizeCssColor(color, '#888888');

    const hexLabel = document.createElement('span');
    hexLabel.style.color = 'var(--accent3)';
    hexLabel.style.fontFamily = "'JetBrains Mono', monospace";
    hexLabel.style.fontSize = '11.5px';
    hexLabel.textContent = color;

    const hint = document.createElement('span');
    hint.className = 'edit-hint';
    hint.textContent = 'EDIT';

    cell.appendChild(swatch);
    cell.appendChild(hexLabel);
    cell.appendChild(hint);
    wrap.appendChild(cell);

    cell.addEventListener('click', () => {
      wrap.innerHTML = '';
      wrap.appendChild(buildColorEditor(featureIdx, propKey, color, renderCollapsed));
    });
  }

  renderCollapsed(currentColor);
  return wrap;
}

function buildColorEditor(featureIdx, propKey, currentColor, onDone) {
  const row = document.createElement('div');
  row.className = 'color-picker-wrap';

  const picker = document.createElement('input');
  picker.type = 'color';
  picker.value = /^#[0-9a-f]{6}$/i.test(currentColor) ? currentColor : '#888888';

  const textInput = document.createElement('input');
  textInput.type = 'text';
  textInput.value = currentColor;
  textInput.maxLength = 9;

  const btnOk = document.createElement('button');
  btnOk.className = 'btn-color-confirm';
  btnOk.textContent = 'Apply';

  const btnCancel = document.createElement('button');
  btnCancel.className = 'btn-color-cancel';
  btnCancel.textContent = 'x';

  picker.addEventListener('input', () => {
    textInput.value = picker.value;
    textInput.classList.remove('invalid');
  });

  textInput.addEventListener('input', () => {
    const v = textInput.value.trim();
    if (/^#[0-9a-f]{6}$/i.test(v)) {
      picker.value = v;
      textInput.classList.remove('invalid');
    } else if (/^#[0-9a-f]{3}$/i.test(v)) {
      picker.value = '#' + v[1]+v[1] + v[2]+v[2] + v[3]+v[3];
      textInput.classList.remove('invalid');
    } else {
      textInput.classList.add('invalid');
    }
  });

  function applyColor() {
    const raw = textInput.value.trim();
    if (textInput.classList.contains('invalid') || !/^#[0-9a-f]{3,8}$/i.test(raw)) {
      textInput.classList.add('invalid');
      return;
    }

    const active = getActiveLayer();
    if (!active) return;

    active.data.features[featureIdx].properties[propKey] = raw;
    refreshLayerStyle(featureIdx);

    // FIX: sanitize fillColor before injecting into style attribute
    const dotEl = document.querySelector('.feature-item[data-idx="' + featureIdx + '"] .f-dot');
    if (dotEl) {
      const p = active.data.features[featureIdx].properties;
      dotEl.style.background = sanitizeCssColor(p.fill || p.fillColor || p['fill-color'], '#888888');
    }
    showToast('Updated ' + propKey + ' to ' + raw, 'success');
    onDone(raw);
  }

  btnOk.addEventListener('click', applyColor);
  btnCancel.addEventListener('click', () => onDone(currentColor));
  textInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') applyColor();
    if (e.key === 'Escape') btnCancel.click();
  });

  setTimeout(() => textInput.focus(), 0);

  row.appendChild(picker);
  row.appendChild(textInput);
  row.appendChild(btnOk);
  row.appendChild(btnCancel);
  return row;
}
