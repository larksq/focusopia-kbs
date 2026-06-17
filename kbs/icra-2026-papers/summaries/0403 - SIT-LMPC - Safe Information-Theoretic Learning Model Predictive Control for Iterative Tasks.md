---
doc_type: short
full_text: sources/0403 - SIT-LMPC - Safe Information-Theoretic Learning Model Predictive Control for Iterative Tasks.md
---

# 0403. SIT-LMPC: Safe Information-Theoretic Learning Model Predictive Control for Iterative Tasks

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SIT-LMPC: Safe Information-Theoretic Learning Model Predictive Control for Iterative Tasks
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.16187v1
- PDF: https://arxiv.org/pdf/2602.16187v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/complex-tasks|Complex Tasks]]
- [[concepts/horizon-tasks|Horizon Tasks]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0403 - SIT-LMPC - Safe Information-Theoretic Learning Model Predictive Control for Iterative Tasks]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zirui Zang, Ahmad Amine, Nick-Marios T. Kokolakis, Truong X. Nghiem, Ugo Rosolia, Rahul Mangharam

