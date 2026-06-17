---
sources: [summaries/show-hn-ai-agent-dd301efd.md]
brief: Structured user preferences an agent retains across sessions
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

# Preference Memory

Preference memory is a persistent layer for AI agents that records what a user **wants** rather than only what happened in a conversation. It helps agents retain corrections, style choices, routing rules, and other recurring instructions across sessions so the same user does not need to repeat them.

## Why it matters

Many agent systems already keep some form of [[concepts/memory-layers|memory]], but raw logs alone do not reliably convert into stable behavior. A user may correct an agent one session, only to face the same mistake in the next session. Preference memory addresses that gap by turning repeated corrections into structured, reusable guidance.

This makes it especially relevant for [[concepts/AI-agents-autonomy-and-verification|AI agents, autonomy, and verification]] workflows where consistency, repeatability, and user trust matter.

## Core idea

Preference memory stores **learned user preferences** as explicit structured records. These records can be consulted before an agent responds, allowing the system to adapt to individual users, teams, or organizations.

Instead of asking the agent to infer intent from scratch every time, preference memory provides a durable profile such as:

- “Always escalate billing issues to a human”
- “Use concise answers for this user”
- “Prefer team-approved terminology”

## Key characteristics

### 1. Structured extraction
Preference memory converts corrections into normalized preference entries rather than keeping only the original chat transcript.

### 2. Confidence accumulation
Repeated confirmations increase the strength of a preference over time. A single correction can be stored, but repeated reinforcement raises confidence that the rule should be applied consistently.

### 3. Hierarchical scope
Preferences can be organized across multiple levels:

- **User**
- **Team**
- **Org**

This allows shared defaults while still preserving individual differences.

### 4. Decay over time
Stale preferences should not remain permanent. Confidence can decay so older rules lose influence unless they continue to be reinforced.

### 5. Separation from memory
Preference memory is not the same as general conversation memory. General memory stores context and history; preference memory stores durable behavioral guidance.

## Source example

The linked source [[summaries/show-hn-ai-agent-dd301efd]] describes a system called pref0, which follows this pattern:

- `POST /track` ingests post-session conversation history
- the system extracts preferences automatically
- `GET /profiles/{user_id}` returns learned preferences before the next response

The example emphasizes a customer support agent that learns routing preferences such as escalating billing issues to a human instead of trying to resolve them automatically.

## Relationship to other concepts

- [[concepts/memory-layers]] — broader systems for storing conversational or agent state
- [[concepts/rag]] — retrieves external knowledge, but does not necessarily learn user-specific behavior
- [[concepts/AI-agents-autonomy-and-verification]] — the larger topic area that includes agent reliability and oversight

## Practical use cases

Preference memory is useful when an agent must serve repeat users and adapt consistently over time:

- customer support triage
- assistant personalization
- enterprise workflow automation
- team-wide policy enforcement
- role-specific agent behavior

## Summary

Preference memory is a specialized mechanism for learning and applying persistent user preferences in AI agents. It improves consistency, reduces repeated corrections, and supports more reliable long-lived agent interactions.