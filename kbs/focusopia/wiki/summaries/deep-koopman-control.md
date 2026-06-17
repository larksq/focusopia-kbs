---
doc_type: short
full_text: sources/deep-koopman-control.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2174
focusopia_cluster_tags:
  - focusopia/cluster/deep-koopman-control-2174
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/deep-koopman-control-2174
---

# Deep Koopman Control

## Overview
This paper proposes a **learning predictive control (LPC)** framework for autonomous-vehicle motion planning that combines **deep Koopman operators**, **actor-critic reinforcement learning**, and **safety-aware constraint handling**. The central idea is to preserve some of the structure of **model predictive control (MPC)** while making policy computation more suitable for real-time execution in nonlinear and uncertain road environments.

## Main contribution
Traditional MPC is strong on control structure and safety reasoning, but it can be slow because it must solve nonlinear, nonconvex optimization problems online. In contrast, pure reinforcement learning can be efficient at inference time but often lacks explicit control-theoretic structure. This work bridges the gap by introducing a **receding-horizon actor-critic policy** built on a **Koopman-lifted dynamics model**, so the controller can operate in an interpretable linear observable space while still learning from data.

## Key ideas
- **Deep Koopman predictor**: The vehicle dynamics are lifted into a higher-dimensional observable space where the evolution is approximated linearly.
- **Learning predictive control**: Instead of computing an open-loop control sequence like classical MPC, the method learns a **closed-loop state-feedback policy** within each prediction interval.
- **Actor-critic structure**: The policy learning process is embedded into an actor-critic framework, but with explicit predictive-control structure.
- **Nonconvex safety handling**: Obstacles are approximated with **convex local surrogate representations**, and **potential-field functions** are used to encode safety constraints.
- **Gradient-aware safety integration**: The potential-field terms and their gradients are directly included in the learning architecture, helping the policy stay obstacle-aware during training and inference.

## Findings
The authors report that the method performs favorably in both simulation and real-world experiments on the **HongQi-EHS3** platform. Compared with **CBF-MPC** and **LMPCC**, the proposed approach shows advantages in:
- **Safety** during obstacle avoidance
- **Computational efficiency** for real-time planning
- **Driving comfort** in diverse scenarios

## Why it matters
This paper is a useful example of how [[concepts/model-predictive-control]] can be combined with [[concepts/koopman-operators]] and [[concepts/reinforcement-learning-for-control]] to produce a practical controller that balances structure, speed, and safety. It also connects to broader themes in [[concepts/safe-control]] and [[concepts/real-time-robot-control]], especially for autonomous driving and other physical systems requiring fast decision-making under constraints.

## Related concepts
- [[concepts/model-predictive-control]]
- [[concepts/koopman-operators]]
- [[concepts/reinforcement-learning-for-control]]
- [[concepts/safe-control]]
- [[concepts/real-time-robot-control]]
- [[concepts/autonomous-driving-motion-planning]]

## Source metadata
- Title: *Learning Predictive Control with Deep Koopman Operators for Autonomous Vehicle Motion Planning*
- Authors: Xinglong Zhang, Yongqian Xiao, Haotian Cao, Xing Zhou, Xin Yin, Xin Xu
- Venue: arXiv
- arXiv: 2606.08136
- Published: 2026-06-06


## Related Concepts
- [[concepts/learning-predictive-control]]
- [[concepts/dynamic-obstacle-safety]]
- [[concepts/temporal-predictive-structure]]
- [[concepts/runtime-safety-filters]]
- [[concepts/control-barrier-functions]]
- [[concepts/feedback-conditioned-planning]]
- [[concepts/world-action-models]]
- [[concepts/simulation-to-real-transfer]]
