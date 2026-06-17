---
source_original_title: "Learning Abstractions for Hierarchical Planning in Program-Synthesis Agents"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "hierarchical-planning-abstractions-0dbe7990"
source_nickname: "Hierarchical Planning Abstractions"
doc_type: short
full_text: sources/hierarchical-planning-abstractions-0dbe7990.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2243
focusopia_cluster_tags:
  - focusopia/cluster/easy-hard-split-2243
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/reward-hacking-1619
  - focusopia/cluster/reward-hacking-1950
  - focusopia/cluster/reward-hacking-1978
  - focusopia/cluster/reward-hacking-2217
  - focusopia/cluster/easy-hard-split-2243
---

# Hierarchical Planning Abstractions

## Overview
This paper introduces **TheoryCoder-2**, a **Theory-Based RL (TBRL)** agent that goes beyond using hand-crafted abstractions by **learning reusable abstractions from experience**. The core idea is to combine an LLM’s in-context learning with **program synthesis** so the agent can discover higher-level theories and use them for **hierarchical planning**.

## Main Contribution
Prior TBRL systems such as TheoryCoder achieved strong generalization, but they depended heavily on **human-provided abstractions**. TheoryCoder-2 addresses this bottleneck by:

- synthesizing abstractions from experience,
- integrating learned abstractions into a hierarchical planning loop,
- reducing reliance on manual prompts and domain engineering.

This makes the agent more flexible and closer to the way humans build and reuse abstractions for efficient problem solving.

## Key Ideas
### Learning abstractions instead of assuming them
The paper treats abstraction discovery as a central problem rather than a fixed design choice. The agent learns reusable symbolic structure that can be applied across tasks, which is important for harder reasoning environments.

### Hierarchical planning with symbolic theories
The learned abstractions are not just descriptive; they are used operationally inside a **hierarchical planning** process. This lets the agent reason at multiple levels of granularity and plan more efficiently.

### LLMs as abstraction synthesizers
The system leverages an LLM’s **in-context learning** ability to produce candidate abstractions from experience, connecting modern language models with ideas from [[concepts/program-synthesis]] and [[concepts/symbolic-reasoning]].

## Experimental Findings
The authors evaluate TheoryCoder-2 on several environments, including:

- **BabyAI**
- **MiniHack**
- **VGDL games**, including **Sokoban**

Across these tasks, TheoryCoder-2 is reported to be:

- more **sample-efficient** than baseline LLM agents with classical planning domain construction,
- stronger than reasoning-based planning baselines,
- better than prior program-synthesis agents such as **WorldCoder**,
- capable of solving complex tasks that baselines cannot.

## Why It Matters
The work shows that abstraction learning can be integrated into a TBRL agent in a practical way. This is relevant to broader efforts in:

- [[concepts/hierarchical-planning]]
- [[concepts/abstraction-learning]]
- [[concepts/theory-based-rl]]
- [[concepts/llm-agents]]
- [[concepts/program-synthesis]]

It suggests a path toward agents that do not merely execute plans, but **invent the concepts needed to plan well**.

## Takeaway
TheoryCoder-2 is a step toward program-synthesis agents that can **discover, reuse, and operationalize abstractions** for efficient generalization in structured environments.

## Related Concepts
- [[concepts/interactive-program-synthesis]]
- [[concepts/planner-augmented-llms]]
- [[concepts/llm-guided-search]]
- [[concepts/easy-hard-split]]
- [[concepts/constraint-guided-generation]]
