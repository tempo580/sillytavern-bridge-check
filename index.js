(() => {
  'use strict';
  if (location.protocol !== 'https:' || !location.hostname.endsWith('.sillytavernonline.app')) return;
  if (document.getElementById('st-bridge-check-status')) return;
  const target = document.getElementById('extensions_settings');
  if (!target) return;
  const label = document.createElement('div');
  label.id = 'st-bridge-check-status';
  label.setAttribute('role', 'status');
  label.textContent = 'Bridge Check loaded. No MCP connection or account changes.';
  target.appendChild(label);
})();
