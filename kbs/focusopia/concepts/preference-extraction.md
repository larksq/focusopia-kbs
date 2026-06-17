---
sources: [summaries/show-hn-ai-agent-dd301efd.md]
brief: Extracting durable user preferences from corrections and behavior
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

# Preference Extraction

## Concept
Preference extraction is the process of inferring a user’s durable wants from corrections, repeated feedback, and interaction patterns, then storing those preferences in a structured form that an AI system can reuse across sessions.

Unlike [[concepts/memory-layers]], which preserve what happened in a conversation, preference extraction aims to learn what the user actually expects the system to do. It is especially useful in agentic systems that serve repeat users, where the same corrections may recur unless the agent can remember stable intent.

## Why it matters
AI agents often fail in a very human way: they remember the chat, but not the lesson. A user may say “always escalate billing issues to a human,” yet the agent forgets this in the next session and repeats the same mistake. Preference extraction addresses this by turning those corrections into persistent rules or structured profile entries.

This makes agent behavior:
- more consistent across sessions
- less repetitive for users
- more personalized at the user, team, or org level
- easier to govern than raw conversational logs

## Core mechanics
Preference extraction systems commonly follow this pattern:

1. **Observe corrections**
   - Capture explicit user feedback such as “don’t do X” or “always do Y.”

2. **Normalize into structure**
   - Convert free-form feedback into categories, fields, or rule-like preferences.

3. **Assign confidence**
   - Give stronger weight to explicit corrections than to implied behavior.

4. **Accumulate across sessions**
   - Reinforce preferences when the same correction appears again.

5. **Decay stale preferences**
   - Reduce confidence over time so old preferences do not remain forever.

6. **Serve before action**
   - Retrieve the learned profile before the agent responds or takes action.

## Source example
The summary page [[summaries/show-hn-ai-agent-dd301efd]] describes a system called pref0 that implements this idea with two endpoints:
- `POST /track` to extract preferences from session history
- `GET /profiles/{user_id}` to fetch learned preferences before responding

The document also describes hierarchical preferences:
- **user** preferences override or refine higher levels
- **team** preferences provide shared conventions
- **org** preferences establish default behavior

## Distinction from related concepts
Preference extraction is related to, but different from:

- [[concepts/memory-layers]] — stores conversation history; preference extraction stores durable user intent
- [[concepts/rag]] — retrieves documents or facts; preference extraction retrieves behavioral guidance
- [[concepts/AI-agents-autonomy-and-verification]] — a broader theme that includes agent consistency, orchestration, and oversight

## Design considerations
Good preference extraction systems usually need to answer several questions:

- Is the signal explicit or inferred?
- How should conflicting preferences be resolved?
- Should preferences be scoped per user, team, or organization?
- How fast should confidence decay?
- What kinds of preferences should require verification or human review?

These choices matter because preference extraction can improve reliability, but it can also encode mistakes if the system overgeneralizes from weak signals.

## Practical value
For repeat-user products, preference extraction helps AI agents behave more like they have learned the user’s operating style. In support, sales, internal tooling, and workflow automation, this can reduce repeated corrections and make the system feel more attentive.

In the context of autonomous systems, it is one piece of a broader reliability stack: memory for history, preference extraction for intent, and verification layers for safe action.
