---
doc_type: short
full_text: sources/0881 - Line-Search Filter Differential Dynamic Programming for Optimal Control with Nonlinear Equality Constraints.md
---

# 0881. Line-Search Filter Differential Dynamic Programming for Optimal Control with Nonlinear Equality Constraints

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Line-Search Filter Differential Dynamic Programming for Optimal Control with Nonlinear Equality Constraints
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.08278v7
- PDF: https://arxiv.org/pdf/2504.08278v7

## Abstract-backed summary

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

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/control-problems|Control Problems]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0881 - Line-Search Filter Differential Dynamic Programming for Optimal Control with Nonlinear Equality Constraints]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ming Xu, Stephen Gould, Iman Shames

