---
doc_type: source
venue: ICRA 2026
paper_index: 1238
---

# 1238. DualGuard MPPI: Safe and Performant Optimal Control by Combining Sampling-Based MPC and Hamilton-Jacobi Reachability

## Provenance

- arXiv: http://arxiv.org/abs/2502.01924v2
- PDF: https://arxiv.org/pdf/2502.01924v2
- Authors: Javier Borquez, Luke Raus, Yusuf Umut Ciftci, Somil Bansal
- Local PDF: not downloaded

## Linked summary

- [[summaries/1238 - DualGuard MPPI - Safe and Performant Optimal Control by Combining Sampling-Based MPC and Hamilton-Jacobi Reachability]]

## Concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/control-problems|Control Problems]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Designing controllers that are both safe and performant is inherently challenging. This
co-optimization can be formulated as a constrained optimal control problem, where the cost function
represents the performance criterion and safety is specified as a constraint. While sampling-based
methods, such as Model Predictive Path Integral (MPPI) control, have shown great promise in tackling
complex optimal control problems, they often struggle to enforce safety constraints. To address this
limitation, we propose DualGuard-MPPI, a novel framework for solving safety-constrained optimal
control problems. Our approach integrates Hamilton-Jacobi reachability analysis within the MPPI
sampling process to ensure that all generated samples are provably safe for the system. On the one
hand, this integration allows DualGuard-MPPI to enforce strict safety constraints; at the same time,
it facilitates a more effective exploration of the environment with the same number of samples,
reducing the effective sampling variance and leading to better performance optimization. Through
several simulations and hardware experiments, we demonstrate that the proposed approach achieves
much higher performance compared to existing MPPI methods, without compromising safety.

