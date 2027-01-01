const form = document.querySelector('#proof-form');
const receipt = document.querySelector('#receipt');
const status = document.querySelector('#proof-status');
const summary = document.querySelector('#rehearsal-summary');
const download = document.querySelector('#download');
const copy = document.querySelector('#copy');
let latest = null;

async function digest(value) {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}

function rehearse(action, risk, evidence) {
  const text = `${action} ${evidence.join(' ')}`.toLowerCase();
  const hasUndoSignal = /(rollback|undo|restore|backup|snapshot|compensat|transaction)/.test(text);
  const hasApproval = /(approv|owner|review|human|sign)/.test(text);
  const riskWeight = { Low: 1, Medium: 2, High: 3 }[risk] || 2;
  const blastRadius = riskWeight === 3 ? 'multi-system or irreversible customer impact' : riskWeight === 2 ? 'one workflow with downstream side effects' : 'contained single-system change';
  const undoCoverage = hasUndoSignal ? (hasApproval ? 'strong' : 'partial') : 'missing';
  const decision = hasUndoSignal && (riskWeight < 3 || hasApproval) ? 'rehearsal_passed' : 'rehearsal_blocked';
  return { method: 'proofmesh-counterfactual-v1', hypothetical_failure: `If “${action}” fails after partial completion`, blast_radius: blastRadius, undo_coverage: undoCoverage, decision, next_step: decision === 'rehearsal_passed' ? 'Attach receipt before execution' : 'Add a tested rollback or human approval before execution' };
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const evidence = document.querySelector('#evidence').value.split('\n').map(item => item.trim()).filter(Boolean);
  const body = { version: 1, receipt_id: `proof_${Date.now().toString(36)}`, actor: document.querySelector('#agent').value.trim() || 'unnamed-agent', action: document.querySelector('#action').value.trim() || 'unknown-action', risk: document.querySelector('#risk').value, evidence, created_at: new Date().toISOString() };
  body.rehearsal = rehearse(body.action, body.risk, evidence);
  body.evidence_hash = await digest(evidence.join('\n'));
  body.receipt_hash = await digest(JSON.stringify(body));
  body.integrity = 'sha256';
  latest = body;
  status.textContent = body.rehearsal.decision === 'rehearsal_passed' ? 'Receipt generated · rehearsal passed' : 'Receipt generated · rehearsal blocked';
  summary.textContent = `${body.rehearsal.decision === 'rehearsal_passed' ? 'PASS' : 'BLOCK'} · ${body.rehearsal.blast_radius} · undo coverage: ${body.rehearsal.undo_coverage}`;
  summary.className = `rehearsal-summary ${body.rehearsal.decision === 'rehearsal_passed' ? 'passed' : 'blocked'}`;
  receipt.textContent = JSON.stringify(body, null, 2);
  download.disabled = false;
  copy.disabled = false;
});

download.addEventListener('click', () => {
  if (!latest) return;
  const blob = new Blob([JSON.stringify(latest, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), { href: url, download: `${latest.receipt_id}.json` });
  link.click();
  URL.revokeObjectURL(url);
});

copy.addEventListener('click', async () => {
  if (!latest) return;
  await navigator.clipboard.writeText(JSON.stringify(latest, null, 2));
  copy.textContent = 'Copied';
  setTimeout(() => { copy.textContent = 'Copy receipt'; }, 1400);
});

const scenarios = {
  export: { agent: 'release-bot', action: 'publish customer export', risk: 'Medium', evidence: 'schema check passed\nsecret scan passed\nowner approved\nsnapshot ready' },
  delete: { agent: 'cleanup-agent', action: 'delete raw production logs', risk: 'High', evidence: 'retention request received\nsecret scan passed' },
  payout: { agent: 'finance-agent', action: 'send vendor payout', risk: 'High', evidence: 'invoice matched\nowner approved\nrollback transaction prepared' }
};

document.querySelectorAll('[data-scenario]').forEach(button => button.addEventListener('click', () => {
  const scenario = scenarios[button.dataset.scenario];
  document.querySelector('#agent').value = scenario.agent;
  document.querySelector('#action').value = scenario.action;
  document.querySelector('#risk').value = scenario.risk;
  document.querySelector('#evidence').value = scenario.evidence;
  form.requestSubmit();
}));
