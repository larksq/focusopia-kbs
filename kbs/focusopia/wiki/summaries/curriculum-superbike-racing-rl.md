---
doc_type: short
full_text: sources/curriculum-superbike-racing-rl.md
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

# Self-Paced Curriculum Reinforcement Learning for Autonomous Superbike Racing in Simulation

## Overview
This paper presents a reinforcement learning framework for training an autonomous superbike racer in simulation. The main contribution is the combination of Soft Actor-Critic (SAC) with [[concepts/curriculum-learning|self-paced curriculum reinforcement learning]] (SPDL) to handle the extra difficulty of two-wheeled racing, where balance and lean angle matter alongside steering and throttle control.

## Core idea
Motorbike racing is harder than four-wheeled autonomous racing because the policy must manage:
- vehicle balance
- lean-angle control
- rapid corrective actions
- stability-sensitive dynamics

To address this, the authors train in VRider SBK, a physics-accurate Unity-based motorbike simulator, and let the curriculum adapt automatically to the agent’s performance instead of requiring manual task design.

## Method
The training setup combines:
- [[concepts/reinforcement-learning|Soft Actor-Critic (SAC)]] as the base RL algorithm
- [[concepts/curriculum-learning|Self-Paced Curriculum Deep Reinforcement Learning (SPDL)]] to generate progressively harder tasks
- a state representation that includes:
  - proprioceptive features
  - lean-angle history
  - global track information through course points
- a reward function shaped to promote track progress while discouraging instability

## Key findings
Preliminary results show that SPDL improves over SAC alone on several dimensions:
- better training efficiency
- lower lap times
- improved driving stability
- stronger performance across multiple tracks and motorbike models

## Why it matters
The work provides a first baseline for RL-based autonomous superbike racing and suggests that adaptive curriculum methods are especially useful in domains with complex, safety-critical dynamics. It also connects to broader efforts in [[concepts/robot-vla-simulations-and-physical-general-intelligence|robot VLA, simulations, and physical general intelligence]] by showing how simulation-based training can scale to more physically demanding control tasks.

## Notable themes
- autonomous racing in simulation
- two-wheeled vehicle control
- curriculum generation without manual task design
- stability-aware reward shaping
- sim-to-policy training for complex dynamics

## Takeaway
The paper argues that combining SAC with self-paced curricula is a promising way to train robust superbike racing agents in simulation, especially when the task requires balancing speed with stability.

## Related Concepts
- [[concepts/self-paced-curriculum-reinforcement-learning]]
- [[concepts/two-wheeled-vehicle-control]]
- [[concepts/sample-efficient-robot-reinforcement-learning]]
- [[concepts/embodied-ai]]
- [[concepts/simulation-to-real-transfer]]
- [[concepts/whole-body-control]]
- [[concepts/hierarchical-reinforcement-learning]]
