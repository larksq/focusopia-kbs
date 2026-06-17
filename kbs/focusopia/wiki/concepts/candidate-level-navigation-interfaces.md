---
sources: [summaries/ea-wm-manipulation-grounding.md, summaries/guitrans2act-behaviors.md, summaries/navwam-goal-navigation.md, summaries/intentnav-spatial-object-nav.md]
brief: Navigation by choosing among grounded, interpretable action candidates.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2045
focusopia_cluster_tags:
  - focusopia/cluster/candidate-level-navigation-interfaces-2045
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/candidate-level-navigation-interfaces-2045
---

# Candidate-Level Navigation Interfaces

Candidate-level navigation interfaces are planning and control schemes where a robot does not directly predict a low-level action sequence from scratch. Instead, it chooses among a set of grounded, interpretable navigation candidates such as frontiers, explored regions, or visually salient targets. This makes the decision process easier to supervise, easier to inspect, and often more transferable across robot embodiments.

## Core idea

Rather than asking a model to output an unconstrained next move, a candidate-level interface first constructs a **spatial-visual candidate space**. Each candidate represents a plausible next search direction or navigation option. A policy then selects among these candidates using memory and semantic cues.

In the IntentNav paper summarized in [[summaries/intentnav-spatial-object-nav]], the candidates are built from:

- **BEV memory** of explored space, unexplored frontiers, and trajectory history
- **Egocentric visual memory** with semantic cues for each candidate

This design converts object navigation into a structured selection problem under partial observability.

## Why it matters

Candidate-level interfaces provide several practical benefits:

- **Interpretability**: the model chooses among explicit options rather than hidden latent actions
- **Better supervision**: human demonstrations can be aligned to candidates
- **Reduced redundancy**: spatial memory helps avoid revisiting already explored areas
- **Transferability**: the same selection interface can transfer across different robot bodies
- **Modularity**: perception, memory, and decision making can be improved separately

## Relation to human imitation

In [[summaries/intentnav-spatial-object-nav]], candidate-level control is paired with **Frontier-based Human-Intent Labeling**, which infers the frontier that best explains a human demonstrator’s likely search intent. This is important because it bridges low-level action traces and higher-level navigation intent.

The result is a policy trained to imitate not just what humans did, but the **search direction** they appeared to intend.

## Key properties

- Works well for [[concepts/object-navigation]] under partial observability
- Uses explicit spatial grounding instead of purely end-to-end action prediction
- Supports imitation from [[concepts/human-demonstrations]]
- Can be combined with [[concepts/vlm-policy]] training
- Enables [[concepts/zero-shot-transfer]] to different robot morphologies

## Typical pipeline

1. Build a map or memory of explored and unexplored space
2. Generate a set of candidate next regions or frontiers
3. Attach semantic or visual descriptors to each candidate
4. Train a policy to rank/select among candidates
5. Use the selected candidate to guide the next navigation step

## In the IntentNav example

IntentNav uses this interface to achieve state-of-the-art performance on multiple ObjectNav benchmarks and to transfer zero-shot to wheeled, quadruped, and humanoid robots. The key insight is that a structured choice among grounded candidates can outperform direct action prediction when the task requires exploration, memory, and semantic search.

## Related concepts

- [[concepts/object-navigation]]
- [[concepts/human-demonstrations]]
- [[concepts/bev-memory]]
- [[concepts/vlm-policy]]
- [[concepts/zero-shot-transfer]]
- [[summaries/intentnav-spatial-object-nav]]


See also: [[summaries/navwam-goal-navigation]]

See also: [[summaries/guitrans2act-behaviors]]

See also: [[summaries/ea-wm-manipulation-grounding]]