# Cellar Proof

> **Live demo:** [suryandugy-glitch.github.io/Cellar-Proof](https://suryandugy-glitch.github.io/Cellar-Proof/) · **Repository:** [github.com/suryandugy-glitch/Cellar-Proof](https://github.com/suryandugy-glitch/Cellar-Proof)

## Trust receipts for autonomous software

Cellar Proof is a working browser MVP for a new Cellar startup thesis: every AI-agent action should produce a portable, tamper-evident receipt containing the actor, requested action, policy context, evidence, and recovery metadata.

**One-line pitch:** Cellar Proof is the evidence layer for agentic software—receipts before autonomy scales.

## Why this could be a company

AI agents are moving from chat to actions that change code, customer data, finances, and operations. Logs answer *what happened* after an incident; they rarely preserve the exact evidence and policy decision that made the action permissible. Cellar Proof turns that decision into a small protocol that can travel across agent frameworks and vendors.

## MVP in this repository

- Polished product landing page for the founding thesis.
- Browser-only receipt generator using the Web Crypto API and SHA-256.
- Deterministic evidence hash and receipt hash.
- JSON export for incident review or downstream ingestion.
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
2. Policy decision and human-approval fields with signed attestations.
3. Append-only ledger with independent verification and search.
4. Rollback adapters for files, database writes, and release systems.
5. Team workspace with incident timelines and compliance exports.

## Honest boundaries

This MVP hashes a receipt in the browser; it is not a production signing service, a compliance certification, or proof that an action was safe. Production work must add key management, server-side authorization, replay protection, retention controls, and independent security review.

## Cellar

Cellar Proof is a Cellar Studio founding product experiment. It builds on the evidence-first ideas in [Cellar Guard](https://github.com/suryandugy-glitch/Cellar-Studio), [Cellar Relay](https://github.com/suryandugy-glitch/Cellar-Relay), and [AgentLedger](https://github.com/suryandugy-glitch/AgentLedger).

## License

MIT — see [LICENSE](LICENSE).
