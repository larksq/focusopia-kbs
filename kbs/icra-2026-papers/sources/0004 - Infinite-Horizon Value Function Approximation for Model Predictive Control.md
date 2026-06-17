---
doc_type: source
venue: ICRA 2026
paper_index: 4
---

# 0004. Infinite-Horizon Value Function Approximation for Model Predictive Control

## Provenance

- arXiv: http://arxiv.org/abs/2502.06760v2
- PDF: https://arxiv.org/pdf/2502.06760v2
- Authors: Armand Jordana, Sébastien Kleff, Arthur Haffemayer, Joaquim Ortiz-Haro, Justin Carpentier, Nicolas Mansard, Ludovic Righetti
- Local PDF: not downloaded

## Linked summary

- [[summaries/0004 - Infinite-Horizon Value Function Approximation for Model Predictive Control]]

## Concepts

- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/control-problems|Control Problems]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Model Predictive Control has emerged as a popular tool for robots to generate complex motions.
However, the real-time requirement has limited the use of hard constraints and large preview
horizons, which are necessary to ensure safety and stability. In practice, practitioners have to
carefully design cost functions that can imitate an infinite horizon formulation, which is tedious
and often results in local minima. In this work, we study how to approximate the infinite horizon
value function of constrained optimal control problems with neural networks using value iteration
and trajectory optimization. Furthermore, we experimentally demonstrate how using this value
function approximation as a terminal cost provides global stability to the model predictive
controller. The approach is validated on two toy problems and a real-world scenario with online
obstacle avoidance on an industrial manipulator where the value function is conditioned to the goal
and obstacle.

