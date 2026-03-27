// ════════════════════════════════════════════════
//  UTILITIES
// ════════════════════════════════════════════════

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function escapeXml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
}

// Validates a user-supplied value is a safe CSS hex color before injecting into style attributes.
// Returns the sanitized hex string or a safe fallback, preventing CSS injection.
function sanitizeCssColor(value, fallback) {
  const str = String(value || '').trim();
  if (/^#[0-9a-f]{3,8}$/i.test(str)) return str;
  return fallback || '#888888';
}

function download(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  downloadBlob(blob, filename);
}

function downloadBlob(blob, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  URL.revokeObjectURL(a.href);
  document.body.removeChild(a);
}

function showToast(msg, type) {
  type = type || 'success';
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast ' + type;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

function collectKeys(features) {
  const keys = new Set();
  features.forEach(f => {
    if (f.properties) Object.keys(f.properties).forEach(k => keys.add(k));
  });
  return Array.from(keys);
}
