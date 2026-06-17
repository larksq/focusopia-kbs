---
doc_type: short
full_text: sources/0413 - Integrated Planning and Control on Manifolds - Factor Graph Representation and Toolkit.md
---

# 0413. Integrated Planning and Control on Manifolds: Factor Graph Representation and Toolkit

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Integrated Planning and Control on Manifolds: Factor Graph Representation and Toolkit
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.04278v1
- PDF: https://arxiv.org/pdf/2510.04278v1

## Abstract-backed summary

Model predictive control (MPC) faces significant limitations when applied to systems evolving on
nonlinear manifolds, such as robotic attitude dynamics and constrained motion planning, where
traditional Euclidean formulations struggle with singularities, over-parameterization, and poor
convergence. To overcome these challenges, this paper introduces FactorMPC, a factor-graph based MPC
toolkit that unifies system dynamics, constraints, and objectives into a modular, user-friendly, and
efficient optimization structure. Our approach natively supports manifold-valued states with
Gaussian uncertainties modeled in tangent spaces. By exploiting the sparsity and probabilistic
structure of factor graphs, the toolkit achieves real-time performance even for high-dimensional
systems with complex constraints. The velocity-extended on-manifold control barrier function
(CBF)-based obstacle avoidance factors are designed for safety-critical applications. By bridging
graphical models with safety-critical MPC, our work offers a scalable and geometrically consistent
framework for integrated planning and control. The simulations and experimental results on the
quadrotor demonstrate superior trajectory tracking and obstacle avoidance performance compared to
baseline methods. To foster research reproducibility, we have provided open-source implementation
offering plug-and-play factors.

## Key concepts

- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0413 - Integrated Planning and Control on Manifolds - Factor Graph Representation and Toolkit]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Peiwen Yang, Weisong Wen, Runqiu Yang, Yuanyuan Zhang, Jiahao Hu, Yingming Chen, Naigui Xiao, Jiaqi Zhao

