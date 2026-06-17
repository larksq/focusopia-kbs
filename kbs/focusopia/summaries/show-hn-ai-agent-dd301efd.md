---
source_original_title: "Show HN: AI agent forgets user preferences every session. This fixes it"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "show-hn-ai-agent-dd301efd"
source_nickname: "Show HN AI Agent"
doc_type: short
full_text: sources/show-hn-ai-agent-dd301efd.md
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

# Show HN AI Agent

## Overview
This document introduces **pref0**, a memory-adjacent layer for AI agents that learns from user corrections and preserves them as **structured preferences** across sessions. The core problem it targets is simple: agents often forget individualized user preferences after a session ends, causing repeated corrections and frustration.

## Main idea
Rather than storing raw chat history like a traditional [[concepts/memory-layers]] system or relying on [[concepts/rag]] to retrieve documents, pref0 tries to infer what the user **wants** from the corrections they make. It then stores that as a persistent preference profile that future agent runs can consult before responding.

## Key concepts
- **Structured preference extraction**: Converts corrections such as “don’t do X” or “always do Y” into machine-readable rules.
- **Confidence accumulation**: Repeated confirmations across sessions increase confidence that a preference is correct.
- **Preference hierarchy**: Preferences can exist at the **user**, **team**, or **org** level, allowing inheritance of defaults.
- **Confidence decay**: Older preferences lose strength over time so stale rules do not persist forever.
- **Minimal API surface**: The system is framed around two endpoints: one to track session history and one to fetch learned preferences.

## How it works
The post gives a simple workflow:
1. A user corrects the agent during a session.
2. After the session, the conversation history is sent to `POST /track`.
3. pref0 extracts a structured preference and assigns it a confidence score.
4. Before the next response, the agent reads `GET /profiles/{user_id}`.
5. If the preference has enough confidence, the agent behaves accordingly without being re-corrected.

## Example use case
In a customer support setting, a user may say billing issues should always be escalated to a human. pref0 learns that rule, reinforces it if the user corrects the agent again later, and eventually routes similar cases directly without further instruction.

## Positioning
The author explicitly says pref0 is **not a replacement for memory**. Instead:
- memory stores what happened,
- pref0 stores what the user prefers.

This makes it a complementary layer for agent systems that serve repeat users and need personalized behavior over time.

## Integrations and scope
The post claims compatibility with tools and frameworks such as:
- LangChain
- CrewAI
- Vercel AI SDK
- raw API calls

That suggests the product is positioned as a lightweight backend utility rather than a full agent framework.

## Notable observations
- The motivation comes from observing that the same preference can be re-corrected **4+ times** before users stop bothering.
- Explicit corrections are weighted more strongly than implied behavior.
- The model treats preferences as durable but not permanent, balancing persistence with adaptation.

## Relevance to the topic
This source fits the broader theme of [[concepts/AI-agents-autonomy-and-verification]] by addressing one of the practical reliability problems in autonomous systems: maintaining consistent behavior across sessions for human users.

## Source notes
- Source: Show HN post on pref0.com
- Author: fliellerjulian
- HN score: 6
- HN comments: 0
- Published: 2026-02-07T23:29:31Z
- Observed: 2026-05-07


## Related Concepts
- [[concepts/preference-memory]]
- [[concepts/preference-extraction]]
- [[concepts/agent-memory]]
- [[concepts/agentic-systems]]
- [[concepts/confidence-based-escalation]]
- [[concepts/audit-trails]]
- [[concepts/delegation-over-memory]]
- [[concepts/verification-signals]]
- [[concepts/verification]]
