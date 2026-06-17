---
sources: [summaries/arc-autonomous-payments-daa39bfc.md, summaries/echelon-trading-agents-24efd288.md]
brief: Controls that constrain agent actions, delegation, and escalation paths.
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

# Agent Permissions and Delegation

## Concept
Agent permissions and delegation are the controls that constrain what an autonomous agent can do, what resources it can access, and whether it can transfer any part of its authority to another agent. This concept is central to building agentic systems that are powerful, but still bounded, auditable, and safer to operate.

A useful distinction emerging from [[summaries/ai-agents-autonomy-and-verification__0013__show-hn-stegcore-a-decision-boundary-for-ai-systems-truth-permission]] is that **verification is not the same as permission**. In other words, even if an agent or action is authenticated or otherwise verified, that does not automatically mean it is allowed to proceed. Permissions and delegation are the layer that decides what can happen next.

## Why it matters
As agents become more autonomous, the main challenge is not only making them capable, but making them **permissioned**. A system with delegation can distribute work across multiple agents while still preserving boundaries around:

- who can act,
- what actions are permitted,
- which assets or accounts can be touched,
- whether authority can be handed off,
- and what should happen when the system is uncertain.

Without these controls, autonomy becomes difficult to trust in high-stakes settings. The failure mode is often not that the system was fake or unverified, but that it was technically capable of doing something it should not have been allowed to do.

## Key elements
- **Permission scoping**: define the exact actions an agent may perform.
- **Delegation rules**: allow an agent to hand off limited authority to another agent.
- **Revocability**: ensure delegated access can be withdrawn.
- **Auditability**: record who delegated what, to whom, and under which constraints.
- **Reputation and identity**: connect permissions to a verified agent identity and trust history.
- **Decision boundaries**: separate verified continuity or identity from the right to execute an action.
- **Defer as an outcome**: support "not yet," "with consent," or "after review" instead of forcing every decision into allow/deny.
- **Constraints and escalation**: encode quorum, guardian review, veto windows, time-locks, and human escalation paths.

## Source connection
The repository [[summaries/echelon-trading-agents-24efd288]] is a concrete example of this concept. Echelon uses:

- [[concepts/identity-and-authentication-for-agents|ERC-8004 identity]] to establish who the agent is,
- [[concepts/agent-permissions-and-delegation|ERC-7715]] for granular permissions,
- [[concepts/agent-delegation-and-autonomy|ERC-7710 delegation]] for controlled authority transfer,
- and agent-to-agent redelegation to support layered autonomy.

This combination shows how delegation can be made more trustworthy when paired with explicit permission boundaries.

The StegCore example in [[summaries/ai-agents-autonomy-and-verification__0013__show-hn-stegcore-a-decision-boundary-for-ai-systems-truth-permission]] adds a complementary framing: a system can accept verified evidence, but still return **allow**, **deny**, or **defer** based on policy context and constraints. That model is especially relevant when permission checks need to be deterministic, narrow, and separated from identity verification.

## Design implications
A good permissions-and-delegation model should:

1. limit the blast radius of any single agent,
2. support partial and task-specific authority,
3. make delegation chains visible,
4. preserve accountability across agent handoffs,
5. and allow the system to defer when permission is not yet clear.

In trading, finance, or any irreversible workflow, these controls matter because an agent may move assets, trigger external side effects, or take actions that cannot easily be rolled back.

The StegCore framing suggests an additional design principle: the permission layer should not be forced to prove truth itself. Instead, it should consume verified continuity or other trusted evidence and then make a bounded decision about whether the action is permitted right now.

## Related concepts
- [[concepts/agentic-systems]]
- [[concepts/verification-for-autonomous-agents]]
- [[concepts/identity-and-authentication-for-agents]]
- [[concepts/reputation-in-agent-systems]]
- [[concepts/decentralized-agent-infrastructure]]
- [[concepts/verification-vs-permission]]
- [[concepts/decision-boundaries-for-agents]]
- [[concepts/recoverable-automation]]

## Takeaway
Agent permissions and delegation are the control layer that makes autonomous agents composable without making them uncontrollable. The strongest systems separate verification from authorization, preserve revocability, and support defer and escalation when permission is not yet safe to grant.

See also: [[summaries/arc-autonomous-payments-daa39bfc]]