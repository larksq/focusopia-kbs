---
doc_type: source
venue: ICRA 2026
paper_index: 881
---

# 0881. Line-Search Filter Differential Dynamic Programming for Optimal Control with Nonlinear Equality Constraints

## Provenance

- arXiv: http://arxiv.org/abs/2504.08278v7
- PDF: https://arxiv.org/pdf/2504.08278v7
- Authors: Ming Xu, Stephen Gould, Iman Shames
- Local PDF: not downloaded

## Linked summary

- [[summaries/0881 - Line-Search Filter Differential Dynamic Programming for Optimal Control with Nonlinear Equality Constraints]]

## Concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/control-problems|Control Problems]]
- [[concepts/time-control|Time Control]]

## Abstract

We present FilterDDP, a differential dynamic programming algorithm for solving discrete-time,
optimal control problems (OCPs) with nonlinear equality constraints. Unlike prior methods based on
merit functions or the augmented Lagrangian class of algorithms, FilterDDP uses a step filter in
conjunction with a line search to handle equality constraints. We identify two important design
choices for the step filter criteria which lead to robust numerical performance: 1) we use the
Lagrangian instead of the cost in the step acceptance criterion and, 2) in the backward pass, we
perturb the value function Hessian. Both choices are rigorously justified, for 2) in particular by a
formal proof of local quadratic convergence. In addition to providing a primal-dual interior point
extension for handling OCPs with both equality and inequality constraints, we validate FilterDDP on
three contact implicit trajectory optimisation problems which arise in robotics.

