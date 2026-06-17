---
sources: [summaries/intent-preserving-policy-completion-ee183ef0.md]
brief: Preserve thesis intent while completing missing execution decisions.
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

# Intent-Preserving Policy Completion

Intent-preserving policy completion is a framework for turning partial human trading guidance into executable actions without altering the original thesis. The central idea is that some source material—especially financial KOL discourse—contains a clear **directional intent** but omits the operational details needed to trade it. Rather than treating those omissions as noise, the framework treats them as a structured separation between **what to do** and **how to do it**.

## Core idea

In this concept, a trading signal is decomposed into two parts:

- **Intent**: the expressed market view, such as buy/sell direction and the reason behind it
- **Execution**: the missing decisions required to operationalize the view, such as timing, sizing, and holding period

The completion model is allowed to infer execution, but it must preserve the original direction and rationale. This makes the approach especially relevant when working with [[concepts/kol-discourse]] or other informal investment commentary.

## Why this matters

Traditional signal extraction often assumes that all missing details must be filled in by hand or by additional heuristics. Intent-preserving policy completion argues that the missing parts are not random omissions; they are a meaningful boundary between human judgment and machine execution. That distinction is valuable in systematic trading because it helps avoid:

- unsupported entries
- directional reversals that contradict the source thesis
- overfitting the model to speculative interpretations of the text

This makes the framework a practical bridge between narrative-driven market opinions and [[concepts/trading-policy-design]].

## Relation to offline reinforcement learning

The concept is closely tied to [[concepts/offline-reinforcement-learning]]. In the cited work, offline RL is used to complete the partial policy implied by KOL discourse. The RL component learns how to fill in the missing execution actions while remaining anchored to the original directional intent.

That means the model is not asked to invent a new strategy from scratch. Instead, it performs constrained completion around a human-provided thesis.

## Key properties

A good intent-preserving completion system should:

- preserve the source thesis
- infer only execution details, not new directional opinions
- avoid contradictory trades
- remain faithful to the original reasoning
- produce tradable actions from incomplete narrative input

These properties make the concept useful for applications involving [[concepts/multimodal-market-signals]] and other noisy or partial financial inputs.

## In the source document

The linked paper frames KOL statements as a partial policy and applies offline reinforcement learning to complete the missing execution layer. Its reported results suggest that this approach can improve return and Sharpe ratio while still maintaining zero unsupported entries and zero directional reversals.

See the source summary: [[summaries/intent-preserving-policy-completion-ee183ef0]].

## Related concepts

- [[concepts/kol-discourse]]
- [[concepts/offline-reinforcement-learning]]
- [[concepts/trading-policy-design]]
- [[concepts/multimodal-market-signals]]
- [[concepts/intent-extraction]]
- [[concepts/execution-modeling]]

## Practical interpretation

A useful mental model is: **the human provides the thesis, and the system fills in the trade mechanics**. The result is not a new opinion, but a completed policy that stays aligned with the original intent.