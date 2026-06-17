---
doc_type: source
venue: ICRA 2026
paper_index: 51
---

# 0051. Graph Neural Planning and Predictive Control for Multi-Robot Communication-Constrained Unlabeled Motion Planning

## Provenance

- arXiv: http://arxiv.org/abs/2605.19209v1
- PDF: https://arxiv.org/pdf/2605.19209v1
- Authors: Manohari Goarin, Yang Zhou, Giuseppe Loianno
- Local PDF: not downloaded

## Linked summary

- [[summaries/0051 - Graph Neural Planning and Predictive Control for Multi-Robot Communication-Constrained Unlabeled Motion Planning]]

## Concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/predictive-control|Predictive Control]]

## Abstract

The multi-robot unlabeled motion planning problem of concurrently assigning robots to goals and
generating safe trajectories is central in many collaborative tasks. Recent Graph Neural Network
methods offer scalable decentralized solutions but rely on simplified dynamics and simulation
environments, overlooking key challenges of real-world deployment such as dynamic feasibility and
communication constraints. To address these gaps, we propose a hierarchical framework that combines
a Graph ATtention Planner (GATP) with a decentralized Nonlinear Model Predictive Controller (NMPC).
GATP provides intermediate subgoals through multi-robot cooperation, and the NMPC enforces safety
under nonlinear dynamics and actuation constraints. We evaluate our framework in both simulation and
real-world quadrotor experiments. Thanks to attention mechanisms and minimal communication
requirements, we demonstrate improved generalization to larger teams, robustness to communication
delays up to 200 ms and practical feasibility with decentralized on-board inference.

