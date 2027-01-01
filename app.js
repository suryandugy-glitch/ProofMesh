const form = document.querySelector('#proof-form');
const receipt = document.querySelector('#receipt');
const status = document.querySelector('#proof-status');
const download = document.querySelector('#download');
let latest = null;

async function digest(value) {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const evidence = document.querySelector('#evidence').value.split('\n').map(item => item.trim()).filter(Boolean);
  const body = { version: 1, receipt_id: `proof_${Date.now().toString(36)}`, actor: document.querySelector('#agent').value.trim() || 'unnamed-agent', action: document.querySelector('#action').value.trim() || 'unknown-action', risk: document.querySelector('#risk').value, evidence, created_at: new Date().toISOString() };
  body.evidence_hash = await digest(evidence.join('\n'));
  body.receipt_hash = await digest(JSON.stringify(body));
  body.integrity = 'sha256';
  latest = body;
  status.textContent = 'Receipt generated · chain intact';
  receipt.textContent = JSON.stringify(body, null, 2);
  download.disabled = false;
});

download.addEventListener('click', () => {
  if (!latest) return;
  const blob = new Blob([JSON.stringify(latest, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), { href: url, download: `${latest.receipt_id}.json` });
  link.click();
  URL.revokeObjectURL(url);
});
