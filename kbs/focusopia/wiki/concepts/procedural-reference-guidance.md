---
sources: [summaries/guitrans2act-behaviors.md]
brief: Procedural reference guidance turns demos into text instructions for agents.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2324
focusopia_cluster_tags:
  - focusopia/cluster/procedural-reference-guidance-2324
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/procedural-reference-guidance-2324
---

# Procedural Reference Guidance

## Definition
Procedural reference guidance is the practice of converting observed behavior into an interpretable procedural description that can guide later execution. Instead of relying only on raw screenshots, trajectories, or hidden model states, the system produces a human-readable reference that explains what happened and how to repeat it.

## Why it matters
This concept is useful when an agent must perform tasks in complex interfaces where direct imitation is brittle. A procedural reference can:

- summarize a demonstration into reusable steps
- preserve action order and task structure
- make the intended operation easier to inspect and debug
- support downstream agents that need a textual plan to follow

In other words, it bridges [[concepts/mobile-gui-understanding]] and [[concepts/agentic-ui-automation]] by turning behavior recognition into actionable guidance.

## How it appears in GUITrans2Act
The source document [[summaries/guitrans2act-behaviors]] describes a Teach-and-Repeat paradigm built on Teach VLM. The model extracts operation-related keyframes from mobile demonstration videos and translates them into step-wise operational knowledge. That generated knowledge acts as a procedural reference for a downstream screen-based execution agent.

Key characteristics from the source:

- **Step-wise**: the guidance preserves execution order.
- **Interpretable**: it is written in natural language, not only latent embeddings.
- **Operational**: it includes action type, target UI element, text arguments, and sequence.
- **Reusable**: the same reference can guide repeated task execution.

## Core components
### 1. Demonstration understanding
A model observes a mobile GUI trajectory and identifies the action-relevant moments.

### 2. Procedural abstraction
The observed interaction is compressed into a concise description of what to do, what to touch, what to type, and in what order.

### 3. Execution guidance
A downstream agent uses the generated procedure as a reference plan while interacting with the interface.

## Relationship to related ideas
Procedural reference guidance overlaps with several nearby concepts:

- [[concepts/procedural-representation]] — encoding behavior as reusable procedure-like structure
- [[concepts/demonstration-learning]] — learning from examples of task execution
- [[concepts/vision-language-models]] — using multimodal models to infer behavior from visual input
- [[concepts/mobile-gui-understanding]] — understanding mobile screen interactions
- [[concepts/task-success-rate]] — the execution metric improved when guidance is applied

## Summary of the source contribution
[[summaries/guitrans2act-behaviors]] shows that procedural reference guidance is not just a description strategy; it is part of a full pipeline that improves agent performance. Teach VLM generates operational knowledge, and the Teach-and-Repeat paradigm uses that knowledge as a procedural guide, yielding better downstream results in Android World.

## Takeaway
Procedural reference guidance is an interpretable control layer for agentic systems: it transforms demonstrations into instructions that can be reused, audited, and executed more reliably than raw perceptual imitation.