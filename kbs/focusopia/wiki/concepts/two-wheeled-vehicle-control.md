---
sources: [summaries/curriculum-superbike-racing-rl.md]
brief: Control of vehicles that must balance while steering, accelerating, and stabilizing.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# Two-Wheeled Vehicle Control

## Overview
Two-wheeled vehicle control refers to the problem of operating vehicles such as motorcycles and superbikes, where the controller must manage not only motion along a path but also balance, lean angle, and stability. Compared with four-wheeled vehicles, two-wheeled platforms are inherently less stable and require faster, more reactive control decisions.

## Why it is difficult
Two-wheeled vehicles introduce control challenges that are qualitatively different from car racing or standard navigation:
- **Balance maintenance**: the vehicle must avoid tipping over
- **Lean-angle regulation**: cornering depends on controlled body and chassis lean
- **Coupled dynamics**: steering, throttle, and body posture interact tightly
- **Instability sensitivity**: small errors can rapidly lead to crashes or loss of speed
- **High reactivity**: control policies must respond quickly to changing track conditions

These factors make two-wheeled vehicle control a strong testbed for [[concepts/reinforcement-learning]] and [[concepts/curriculum-learning]] approaches that must learn complex dynamics from interaction.

## Relation to autonomous racing
In autonomous racing, two-wheeled vehicles require a controller to optimize both speed and stability. This is harder than racing a car because the policy must trade off aggressive cornering against the risk of falling or oscillating.

The source document [[summaries/curriculum-superbike-racing-rl]] shows this clearly in the context of superbike racing in simulation. The paper trains an agent in VRider SBK, a physics-accurate Unity-based motorbike simulator, and uses a reward design that encourages progress while penalizing instability-inducing behavior.

## Key techniques used in the source document
The superbike racing paper highlights several ideas that are especially relevant to two-wheeled vehicle control:
- **Self-paced curriculum learning** to gradually expose the agent to harder racing tasks
- **Soft Actor-Critic (SAC)** as the base reinforcement learning method
- **Lean-angle history** in the state representation to capture temporal balance dynamics
- **Course-point track features** to help the policy reason about the global route
- **Reward shaping** that values progress and stability together

## Typical control objectives
A two-wheeled controller often tries to:
- stay upright
- follow a target path
- regulate lean during turns
- accelerate efficiently without destabilizing the vehicle
- recover from disturbances or small slips

In racing settings, these objectives are coupled with lap-time optimization, which makes the problem especially demanding.

## Broader significance
Two-wheeled vehicle control is important as both a practical robotics problem and a benchmark for learning systems that must handle underactuated, unstable dynamics. It is relevant to:
- autonomous racing
- simulation-based policy learning
- stability-aware reward design
- adaptive training curricula
- future physical general intelligence work that requires robust motor control in complex environments

## Related concepts
- [[concepts/reinforcement-learning]]
- [[concepts/curriculum-learning]]
- [[concepts/simulation-based-training]]
- [[concepts/autonomous-racing]]
- [[concepts/stability-aware-control]]
- [[summaries/curriculum-superbike-racing-rl]]

## Takeaway
Two-wheeled vehicle control is a demanding control problem because success depends on balancing speed, steering, and stability at the same time. The superbike racing study shows that curriculum-based reinforcement learning can significantly improve performance on this class of tasks.