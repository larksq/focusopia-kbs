---
doc_type: source
venue: ICRA 2026
paper_index: 403
---

# 0403. SIT-LMPC: Safe Information-Theoretic Learning Model Predictive Control for Iterative Tasks

## Provenance

- arXiv: http://arxiv.org/abs/2602.16187v1
- PDF: https://arxiv.org/pdf/2602.16187v1
- Authors: Zirui Zang, Ahmad Amine, Nick-Marios T. Kokolakis, Truong X. Nghiem, Ugo Rosolia, Rahul Mangharam
- Local PDF: not downloaded

## Linked summary

- [[summaries/0403 - SIT-LMPC - Safe Information-Theoretic Learning Model Predictive Control for Iterative Tasks]]

## Concepts

- [[concepts/complex-tasks|Complex Tasks]]
- [[concepts/horizon-tasks|Horizon Tasks]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Robots executing iterative tasks in complex, uncertain environments require control strategies that
balance robustness, safety, and high performance. This paper introduces a safe information-theoretic
learning model predictive control (SIT-LMPC) algorithm for iterative tasks. Specifically, we design
an iterative control framework based on an information-theoretic model predictive control algorithm
to address a constrained infinite-horizon optimal control problem for discrete-time nonlinear
stochastic systems. An adaptive penalty method is developed to ensure safety while balancing
optimality. Trajectories from previous iterations are utilized to learn a value function using
normalizing flows, which enables richer uncertainty modeling compared to Gaussian priors. SIT-LMPC
is designed for highly parallel execution on graphics processing units, allowing efficient real-time
optimization. Benchmark simulations and hardware experiments demonstrate that SIT-LMPC iteratively
improves system performance while robustly satisfying system constraints.

