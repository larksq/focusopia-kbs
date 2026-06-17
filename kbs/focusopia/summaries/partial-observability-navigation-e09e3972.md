---
source_original_title: "LLMs for Text-Based Exploration and Navigation Under Partial Observability"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "partial-observability-navigation-e09e3972"
source_nickname: "Partial Observability Navigation"
doc_type: short
full_text: sources/partial-observability-navigation-e09e3972.md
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

# Partial Observability Navigation

## Overview
This paper studies whether large language models can act as **text-only controllers** in partially observable gridworlds without tools, code execution, or program synthesis. The setting is designed to mimic navigation tasks where the agent only sees a local window and must choose among `UP`, `RIGHT`, `DOWN`, and `LEFT`.

## Core contribution
The authors introduce a **reproducible benchmark** with oracle localization in fixed ASCII gridworlds. At each step, the model receives only a `5×5` local view around the agent and must solve two tasks across three increasingly difficult layouts:

- **Exploration**: maximize revealed area under partial observability
- **Navigation**: reach the goal using the shortest path possible

The study evaluates **nine contemporary LLMs** spanning open and proprietary systems, dense and Mixture-of-Experts architectures, and both instruction-tuned and reasoning-tuned variants.

## Main findings
- **Reasoning-tuned models** are the most reliable at completing navigation across all layouts.
- Even when they succeed, they are still **less efficient than oracle paths**.
- **Few-shot prompting** helps reasoning-tuned models most, mainly by:
  - reducing invalid moves
  - shortening trajectories
- Classic dense instruction models remain **inconsistent** under partial observability.
- Models show strong **action priors** such as repeated `UP` or `RIGHT` tendencies, which can produce looping behavior.
- **Training regimen and test-time deliberation** predict performance better than raw parameter count.

## Interpretation
The results suggest that LLM control under partial observability is not just a matter of scale. Instead, the key predictors are:

- whether the model was trained for reasoning
- whether it benefits from deliberate test-time behavior
- whether prompting provides enough structure to suppress invalid actions

This points toward a practical hybrid direction: combine LLMs with **classical online planners** for deployable partial-map systems.

## Why it matters
This paper connects to [[concepts/symbolic-reasoning]], [[concepts/llm-planning]], and [[concepts/partial-observability]] by showing that language models can perform navigation-like decision making without explicit symbolic code, but still benefit from structured control mechanisms. It is especially relevant to work on [[concepts/program-synthesis]] and hybrid reasoning systems because it highlights the limits of raw language-model control and the value of planner-style augmentation.

## Key concepts
- Partial observability
- Text-only control
- ASCII gridworld benchmark
- Oracle localization
- Exploration vs. navigation
- Reasoning-tuned vs. instruction-tuned LLMs
- Few-shot prompting
- Action priors and looping
- Hybrid LLM + planner systems

## Takeaway
LLMs can navigate under partial observability, but their best performance comes from reasoning-oriented training and lightweight prompt support, not from parameter count alone.

## Related Concepts
- [[concepts/partial-observability-control]]
- [[concepts/planner-augmented-llms]]
- [[concepts/robust-controller-synthesis]]
- [[concepts/llm-guided-search]]
- [[concepts/learning-transfer-in-training]]
- [[concepts/temporal-logic-specifications]]
