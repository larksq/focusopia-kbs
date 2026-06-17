---
sources: [summaries/weaver-world-model.md, summaries/serf-feature-map.md]
brief: Latent maps that encode scene and robot state for long-horizon control.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2332
focusopia_cluster_tags:
  - focusopia/cluster/spatiotemporal-representation-for-robot-control-2332
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/spatiotemporal-representation-for-robot-control-2332
---

# Spatiotemporal Representation for Robot Control

## Concept
A spatiotemporal representation for robot control is a persistent internal state that tracks how both the environment and the robot body change over time. Instead of relying only on the current camera image, the controller conditions on a structured latent map that preserves location, object state, motion history, and progress toward the task.

This concept is central to long-horizon [[concepts/long-horizon-manipulation|long-horizon manipulation]] and [[concepts/robot-vla|robot VLA]] systems, where successful behavior depends on memory, localization, and recovery from scene changes.

## Why It Matters
Image-only policies often struggle when:
- the robot moves through multiple rooms or viewpoints,
- objects shift, drop, or get occluded,
- the task requires remembering prior subgoals,
- the robot must infer its own configuration over time.

A spatiotemporal representation addresses these issues by providing the policy with an evolving state that captures both where things are and how they have changed.

## Core Characteristics
A useful spatiotemporal robot-control representation typically includes:

- **Persistence over time**: state is updated continuously rather than rebuilt from scratch each frame.
- **Joint scene and robot modeling**: the environment and articulated robot body are represented together.
- **Spatial structure**: information is organized in a map-like form rather than only as unstructured embeddings.
- **Multi-scale context**: the policy can access both local detail and broader global layout.
- **Action relevance**: the representation is designed to support control, navigation, and manipulation decisions.

## SERF as an Example
The paper summarized in [[summaries/serf-feature-map]] provides a concrete implementation of this concept through the **SERF map**.

### What SERF Represents
SERF encodes:
- the **environment** as neural points in a shared latent space,
- the **robot body** as neural points in the same space,
- temporal evolution through online updates from observations and proprioception.

### How It Is Updated
- **Environment state** is updated with object-level rigid tracking.
- **Robot state** is updated with forward kinematics.
- The representation is maintained online as the robot acts.

### How It Supports Control
SERF extracts map tokens from multiple reference frames and spatial scales, then feeds those tokens into a vision-language-action policy. This gives the controller:
- local context for immediate manipulation,
- global context for navigation and planning,
- continuity across viewpoints and time.

## Benefits for Robot Control
Spatiotemporal representations can improve control by enabling:

- **better localization** in changing environments,
- **task-progress awareness** over long action sequences,
- **robustness to scene shifts** and partial observability,
- **faster subgoal completion** through more direct trajectories,
- **failure recovery** when objects move or are dropped.

In SERF, these benefits appear in long-horizon household manipulation on BEHAVIOR-1K.

## Related Ideas
This concept connects closely to:
- [[concepts/robot-vla|robot VLA]]
- [[concepts/long-horizon-manipulation|long-horizon manipulation]]
- [[concepts/scene-representation|scene representation]]
- [[concepts/spatial-memory|spatial memory]]
- [[concepts/proprioception|proprioception]]
- [[concepts/forward-kinematics|forward kinematics]]
- [[concepts/object-tracking|object tracking]]

## Summary
Spatiotemporal representations for robot control give policies an evolving map of the robot and its world, improving reasoning, robustness, and recovery in long-horizon tasks.

See also: [[summaries/weaver-world-model]]