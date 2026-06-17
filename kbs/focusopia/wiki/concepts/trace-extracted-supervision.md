---
sources: [summaries/mu0-trace-world-model.md]
brief: Auto-derived trace supervision from video for scalable robot pretraining.
---

# Trace-Extracted Supervision

Trace-extracted supervision is a training signal built by automatically deriving **3D interaction traces** from video, so a world model can learn physical dynamics without manual action labels. In the context of [[summaries/mu0-trace-world-model]], it is the supervision pipeline used to pretrain a scalable world model on diverse visual data.

## Core Idea

Instead of annotating robot actions or reconstructing dense pixels, trace-extracted supervision focuses on the motion of salient interaction points, such as:

- objects
- tools
- hands
- contact regions

These points are turned into smooth 3D trajectories that serve as compact, embodiment-agnostic targets for learning.

## How It Works in $μ_0$

The source document describes a pipeline called **TraceExtract** that automatically creates training supervision from video by:

1. selecting keypoints,
2. constructing globally aligned traces,
3. associating motion segments with hierarchical language captions.

This lets the model learn from broad video corpora without needing robot-specific action labels.

## Why It Matters

Trace-extracted supervision addresses two major limitations of prior robot learning approaches:

- **Pixel-space video prediction** can waste capacity on appearance reconstruction rather than physical structure.
- **Action-labeled training** is hard to scale across embodiments because action spaces differ from robot to robot.

By using traces instead, the supervision becomes:

- more compact than pixel prediction,
- more transferable across embodiments,
- easier to gather from diverse videos,
- better aligned with physical interaction.

## Relation to World Models and Robot Learning

In [[concepts/world-models]], supervision is often designed to predict future environment states. Trace-extracted supervision narrows that objective to the most physically meaningful parts of the scene, making it especially useful for [[concepts/robot-vla]] systems and [[concepts/action-free-pretraining]].

It also supports the idea of [[concepts/embodiment-agnostic-representation]]: the same learned representation can be paired later with different action experts for different robots.

## Key Properties

- **Automatic**: derived from existing video rather than manual labeling.
- **3D-aware**: captures motion in a physically meaningful coordinate space.
- **Sparse and structured**: focuses on salient interaction points.
- **Reusable**: can pretrain a frozen world model that downstream controllers reuse.
- **Scalable**: designed to work across many sources and embodiments.

## Related Pages

- [[summaries/mu0-trace-world-model]]
- [[concepts/world-models]]
- [[concepts/robot-vla]]
- [[concepts/action-free-pretraining]]
- [[concepts/embodiment-agnostic-representation]]
- [[concepts/traces-in-robot-learning]]