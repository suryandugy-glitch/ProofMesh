# ProofMesh

> **Live demo:** [suryandugy-glitch.github.io/ProofMesh](https://suryandugy-glitch.github.io/ProofMesh/) · **Repository:** [github.com/suryandugy-glitch/ProofMesh](https://github.com/suryandugy-glitch/ProofMesh)

## Trust receipts for autonomous software

ProofMesh is a working browser MVP for a new startup thesis: every AI-agent action should produce a portable, tamper-evident receipt containing the actor, requested action, policy context, evidence, and recovery metadata.

**One-line pitch:** ProofMesh is the evidence layer for agentic software—receipts before autonomy scales.

## Differentiation thesis

The market already has agent observability, governance dashboards, and audit-log products. ProofMesh should not compete by becoming another dashboard. Its focused wedge is **counterfactual proof**: before a high-impact agent action executes, ProofMesh asks what could break, what evidence justifies the action, and whether the proposed undo path actually closes the blast radius. The receipt records that rehearsal alongside the action, so a reviewer can inspect not only what happened, but what the system proved would happen if it went wrong.

This is a product thesis, not a claim that no competitor exists. The moat has to come from the open receipt format, a growing library of reversible-action simulations, and a dataset of failure-to-recovery patterns that generic observability tools do not capture.

## Why this could be a company

AI agents are moving from chat to actions that change code, customer data, finances, and operations. Logs answer *what happened* after an incident; they rarely preserve the exact evidence and policy decision that made the action permissible. ProofMesh turns that decision into a small protocol that can travel across agent frameworks and vendors.

## MVP in this repository

- Polished product landing page for the founding thesis.
- Browser-only receipt generator using the Web Crypto API and SHA-256.
- Deterministic evidence hash and receipt hash.
- Local counterfactual rehearsal that estimates blast radius, detects undo/approval signals, and blocks weak reversibility.
- Environment-snapshot language for deterministic replay and future SDK integrations.
- Private browser-local receipt vault with search, pass/block filters, reload, and JSON export.
- JSON export for incident review or downstream ingestion.

## Free implementation stack

ProofMesh stays dependency-light and deploys on free GitHub Pages. When the product grows, the UI can adopt free creator-maintained building blocks without vendor lock-in: [Tabler Icons](https://github.com/tabler/tabler-icons) for MIT-licensed SVG iconography, [Lucide](https://github.com/lucide-icons/lucide) for ISC-licensed interface icons, and [Chart.js](https://github.com/chartjs/Chart.js) for MIT-licensed trace analytics. The current MVP deliberately uses native HTML/CSS/JavaScript so the demo remains portable and fast.
- No network calls, credentials, analytics, or customer data collection.

## Run locally

This is a zero-dependency static MVP:

```bash
python -m http.server 8000
```

Open http://localhost:8000 and generate a receipt in the interactive demo.

## YC-style wedge

Start with engineering and operations teams running agents in high-friction workflows: release gates, data exports, finance operations, and customer-support actions. The first paid product is a hosted receipt ledger plus SDK adapters; the open receipt format is the distribution wedge.

## Roadmap

1. SDK adapters for OpenAI Agents, LangGraph, and MCP tool calls.
2. Counterfactual rehearsal engine for files, database writes, releases, and customer-data operations.
3. Policy decision and human-approval fields with signed attestations.
4. Append-only ledger with independent verification and search.
5. Rollback adapters plus a team workspace for incident timelines and compliance exports.

## Honest boundaries

This MVP hashes a receipt in the browser; it is not a production signing service, a compliance certification, or proof that an action was safe. Production work must add key management, server-side authorization, replay protection, retention controls, and independent security review.

## Independence

ProofMesh is a standalone startup concept and is not a Cellar Studio product or subsidiary. It was informed by prior experiments in agent safety and auditability, but has its own brand, roadmap, and repository.

## License

MIT — see [LICENSE](LICENSE).
