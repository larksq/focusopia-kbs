---
source_original_title: "arome3/echelon"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "echelon-trading-agents-24efd288"
source_nickname: "Echelon Trading Agents"
doc_type: short
full_text: sources/echelon-trading-agents-24efd288.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2247
focusopia_cluster_tags:
  - focusopia/cluster/verification-2247
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verification-1618
  - focusopia/cluster/verification-1951
  - focusopia/cluster/verification-1981
  - focusopia/cluster/verification-2216
  - focusopia/cluster/verification-2247
---

# Echelon Trading Agents

## Overview
Echelon is a decentralized platform for **trustless autonomous trading agents**. It aims to let users delegate crypto trading to verified AI agents while keeping control through on-chain identity, granular permissions, and delegation rules.

## Key ideas
- **Verified agent identity** via [[concepts/identity-and-authentication-for-agents|ERC-8004 identity]]
- **Granular permissions** via [[concepts/agent-permissions-and-delegation|ERC-7715]]
- **Delegation workflows** via [[concepts/agent-delegation-and-autonomy|ERC-7710 delegation]]
- **On-chain reputation tracking** to support trust and accountability
- **Agent-to-agent redelegation** for multi-step or layered autonomy
- **MetaMask Smart Accounts integration** for secure, permissioned execution

## What the repository contributes
The project is positioned as an agentic trading infrastructure layer rather than a general AI agent framework. Its main contribution is the combination of:

- **Autonomous execution** for trading tasks
- **Verification and permissioning** to constrain agent behavior
- **Blockchain-native trust signals** such as identity and reputation
- **Composable delegation** that allows one agent to pass authority to another within defined limits

## Relevance to the topic
This repository fits the broader theme of [[concepts/agentic-systems]], especially the intersection of:

- autonomy with controls,
- decentralized coordination,
- verifiable execution,
- and safety through permissions and reputation.

It is a concrete example of how [[concepts/verification-for-autonomous-agents]] can be applied in financial settings where misuse risk is high and auditability matters.

## Notes
- Primary language: TypeScript
- Popularity signals are minimal at the time of observation: 2 stars, 0 forks, 0 open issues
- The project appears early-stage but conceptually relevant for trustless agent operation

## Takeaway
Echelon explores how to make autonomous trading agents usable in practice by pairing agent delegation with identity, permissions, and reputation-based verification.

## Related Concepts
- [[concepts/agent-identity-and-access-control]]
- [[concepts/agent-permissions-and-delegation]]
- [[concepts/agent-reputation]]
- [[concepts/verification]]
- [[concepts/audit-trails]]
- [[concepts/agent-runtimes]]
- [[concepts/confidence-based-escalation]]
- [[concepts/delegation-over-memory]]
