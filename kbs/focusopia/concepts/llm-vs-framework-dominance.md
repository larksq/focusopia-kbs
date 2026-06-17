---
sources: [summaries/manipulative-copy-trading-bots-d1ca8557.md, summaries/coding-agent-drivers-7e676b42.md]
brief: LLM quality matters more than framework design in agent outcomes.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# LLM vs. Framework Dominance

**LLM vs. Framework Dominance** is the idea that, in coding agents, the underlying **language model** is the primary driver of both task outcomes and observed behavior, while the surrounding **framework** has a smaller and diminishing effect as model quality improves.

This concept is central to [[summaries/coding-agent-drivers-7e676b42]], which finds that agents sharing the same LLM agree on far more tasks than agents sharing the same framework.

## Core idea

Coding agents are usually built from two layers:

1. **The LLM** — the core reasoning and generation engine
2. **The framework** — the orchestration layer that shapes prompts, tool use, and action loops

This paper argues that, although frameworks do influence tactics, the **LLM dominates** the final result. In practice, the model determines more of:

- whether the agent succeeds or fails
- which tasks it can solve
- how it structures its trajectory
- how much it benefits from framework prompting

## Evidence from the source

The study analyzes **9,374 trajectories** from **19 agents**, including **8 coding agent frameworks** and **14 LLMs**, across **500 tasks**. Its main comparative result is that:

- agents using the **same LLM** behave more similarly than agents using the same framework
- framework-level performance gaps shrink as newer LLMs improve
- framework prompts still shape tactics, but less strongly for better models

This suggests that framework design is important, but mostly as a secondary control layer around a stronger causal force: the model itself.

## Why this matters

The concept changes how to interpret agent benchmarks and product design:

- A framework may look strong simply because it is paired with a better model.
- A weak framework may appear underpowered even when the main bottleneck is model capability.
- Improvements to model quality can reduce the marginal impact of orchestration differences.

For evaluation, this means researchers should separate:

- **model effects**
- **framework effects**
- **task difficulty effects**

Otherwise, comparisons can misattribute performance to the wrong layer.

## Related ideas

This concept connects closely with:

- [[behavioral drivers of agent performance]]
- [[coding agent evaluation]]
- [[trajectory analysis]]
- [[task difficulty confounding]]
- [[architectural reasoning]]
- [[domain knowledge]]

## Practical takeaway

If you are choosing between investing in a better framework or a better model, this paper implies that **model upgrades usually matter more**. Frameworks still matter for prompting, guardrails, and workflow shape, but their influence is increasingly limited when the LLM becomes more capable.

## Source linkage

Primary source: [[summaries/coding-agent-drivers-7e676b42]]

See also: [[summaries/manipulative-copy-trading-bots-d1ca8557]]