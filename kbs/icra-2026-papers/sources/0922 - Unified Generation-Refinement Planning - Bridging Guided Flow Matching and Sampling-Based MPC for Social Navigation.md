---
doc_type: source
venue: ICRA 2026
paper_index: 922
---

# 0922. Unified Generation-Refinement Planning: Bridging Guided Flow Matching and Sampling-Based MPC for Social Navigation

## Provenance

- arXiv: http://arxiv.org/abs/2508.01192v3
- PDF: https://arxiv.org/pdf/2508.01192v3
- Authors: Kazuki Mizuta, Karen Leung
- Local PDF: not downloaded

## Linked summary

- [[summaries/0922 - Unified Generation-Refinement Planning - Bridging Guided Flow Matching and Sampling-Based MPC for Social Navigation]]

## Concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Robust robot planning in dynamic, human-centric environments remains challenging due to multimodal
uncertainty, the need for real-time adaptation, and safety requirements. Optimization-based planners
enable explicit constraint handling but can be sensitive to initialization and struggle in dynamic
settings. Learning-based planners capture multimodal solution spaces more naturally, but often lack
reliable constraint satisfaction. In this paper, we introduce a unified generation-refinement
framework that combines reward-guided conditional flow matching (CFM) with model predictive path
integral (MPPI) control. Our key idea is a bidirectional information exchange between generation and
optimization: reward-guided CFM produces diverse, informed trajectory priors for MPPI refinement,
while the optimized MPPI trajectory warm-starts the next CFM generation step. Using autonomous
social navigation as a motivating application, we demonstrate that the proposed approach improves
the trade-off between safety, task performance, and computation time, while adapting to dynamic
environments in real-time. The source code is publicly available at https://cfm-mppi.github.io.

