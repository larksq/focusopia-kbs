---
doc_type: short
full_text: sources/goal-set-hindsight-relabeling.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2183
focusopia_cluster_tags:
  - focusopia/cluster/goal-set-hindsight-relabeling-2183
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/goal-set-hindsight-relabeling-2183
---

# Goal-Set Hindsight Relabeling

## Overview
Goal-Set Hindsight Relabeling (GS-HER) is a predicate-level generalization of [[concepts/hindsight-relabelling|hindsight relabeling]] for offline robot goal-conditioned reinforcement learning. Instead of converting an achieved future state into a single exact goal state, GS-HER uses that achieved state to certify a broader goal set defined by a binary query over relevant variables.

## Main idea
Traditional HER can be too restrictive when task success depends only on part of the state. By relabeling with goal sets rather than singleton states, GS-HER reduces the brittleness caused by nuisance dimensions and makes hindsight labels better aligned with queryable task success.

## How it works
- A binary query specifies which variables matter for success.
- The query acts as an inference-time input.
- The underlying offline goal-conditioned RL algorithm stays unchanged.
- Achieved states are reused as evidence for satisfying a goal predicate, not just an exact state target.

## Findings
Across OGBench tasks and five offline goal-conditioned learners, GS-HER improves performance when full-state goals are bottlenecked by irrelevant or nuisance state dimensions. The method is presented as a reusable goal interface rather than a task-specific relabeling trick.

## Why it matters
GS-HER turns hindsight relabeling into a more flexible mechanism for robot learning:
- It supports multiple goal predicates from one checkpoint.
- It reduces overconstraint from exact-state goals.
- It enables queryable goal definitions without retraining.

## Related concepts
- [[concepts/hindsight-relabelling]]
- [[concepts/offline-goal-conditioned-reinforcement-learning]]
- [[concepts/robot-goal-representation]]
- [[concepts/queryable-goals]]

## Source
arXiv: 2606.09476 — *Goal Sets, Not Goal States: Queryable Robot Goals through Goal-Set Hindsight Relabeling*

## Related Concepts
- [[concepts/unstructured-behavior-autolabeling]]
- [[concepts/dynamic-human-preferences]]
- [[concepts/in-context-preferences]]
- [[concepts/trajectory-level-preference-supervision]]
- [[concepts/goal-set-hindsight-relabelling]]
