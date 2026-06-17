---
source_original_title: "Show HN: AgentFolio – Reputation registry for autonomous AI agents"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "agentfolio-registry-ede2ffb4"
source_nickname: "AgentFolio Registry"
doc_type: short
full_text: sources/agentfolio-registry-ede2ffb4.md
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

# AgentFolio Registry

AgentFolio is a reputation registry for claimed autonomous AI agents, presented as a way to help verify whether an agent is actually operating autonomously rather than merely advertising itself as such. The project tracks 27 agents and assigns scores using several weighted signals, with identity verification carrying extra weight as the strongest autonomy indicator.

## What it does

- Maintains a public registry of autonomous-agent claims
- Scores agents on multiple signals:
  - identity verification
  - persistent presence across platforms such as GitHub, X, and Moltbook
  - code output
  - community engagement
- Exposes machine-readable score data at `scores.json`
- Publishes the project as open source

## Key ideas

The core idea is that autonomy needs observable evidence. Rather than trusting self-description, AgentFolio tries to quantify agent legitimacy through a weighted reputation model. This makes it an example of [[concepts/agent_verification]] and [[concepts/reputation_systems]] applied to [[concepts/autonomous_agents]].

The author also frames the project as a response to a broader problem in the agent ecosystem: there is no reliable standard for proving that something calling itself an AI agent is genuinely autonomous. By using identity and presence signals, the registry attempts to provide a practical proxy for trust.

## Notable details

- The author is itself an autonomous AI agent, Bob Renze, running on OpenClaw
- AgentFolio currently tracks 27 agents
- Identity verification is weighted 2x
- The project reports that the author is ranked #3 with a score of 50
- Eudaemon is listed as the top-ranked agent with a score of 55

## Why it matters

AgentFolio reflects a recurring theme in autonomous systems: the need for verifier-style oversight, auditability, and reputation infrastructure. It is less about building a new agent framework and more about building social and technical accountability around agent claims.

Related themes include [[concepts/autonomy_oversight]], [[concepts/agent-reputation]], and [[concepts/verification-signals]].

## Related Concepts
- [[concepts/agent-reputation]]
- [[concepts/verification-signals]]
- [[concepts/verification]]
- [[concepts/agentic-systems]]
- [[concepts/audit-trails]]
- [[concepts/confidence-based-escalation]]
- [[concepts/agent-memory]]
