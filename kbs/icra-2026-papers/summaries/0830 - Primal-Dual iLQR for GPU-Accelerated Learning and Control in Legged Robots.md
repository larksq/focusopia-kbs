---
doc_type: short
full_text: sources/0830 - Primal-Dual iLQR for GPU-Accelerated Learning and Control in Legged Robots.md
---

# 0830. Primal-Dual iLQR for GPU-Accelerated Learning and Control in Legged Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Primal-Dual iLQR for GPU-Accelerated Learning and Control in Legged Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.07823v3
- PDF: https://arxiv.org/pdf/2506.07823v3

## Abstract-backed summary

This paper introduces a novel Model Predictive Control (MPC) implementation for legged robot
locomotion that leverages GPU parallelization. Our approach enables both temporal and state-space
parallelization by incorporating a parallel associative scan to solve the primal-dual
Karush-Kuhn-Tucker (KKT) system. In this way, the optimal control problem is solved in
$\mathcal{O}(\log^2(n)\log{N} + \log^2(m))$ complexity, instead of $\mathcal{O}(N(n + m)^3)$, where
$n$, $m$, and $N$ are the dimension of the system state, control vector, and the length of the
prediction horizon. We demonstrate the advantages of this implementation over two state-of-the-art
solvers (acados and crocoddyl), achieving up to a 60\% improvement in runtime for Whole Body
Dynamics (WB)-MPC and a 700\% improvement for Single Rigid Body Dynamics (SRBD)-MPC when varying the
prediction horizon length. The presented formulation scales efficiently with the problem state
dimensions as well, enabling the definition of a centralized controller for up to 16 legged robots
that can be computed in less than 25 ms. Furthermore, thanks to the JAX implementation, the solver
supports large-scale parallelization across multiple environments, allowing the possibility of
performing learning with the MPC in the loop directly in GPU. The code associated with this work can
be found at https://github.com/iit-DLSLab/mpx.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/robots-this|Robots This]]

## Source note

- [[sources/0830 - Primal-Dual iLQR for GPU-Accelerated Learning and Control in Legged Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lorenzo Amatucci, João Sousa-Pinto, Giulio Turrisi, Dominique Orban, Victor Barasuol, Claudio Semini

