---
doc_type: source
venue: ICRA 2026
paper_index: 552
---

# 0552. Trajectory Planning Using Safe Ellipsoidal Corridors As Projections of Orthogonal Trust Regions

## Provenance

- arXiv: http://arxiv.org/abs/2509.19734v1
- PDF: https://arxiv.org/pdf/2509.19734v1
- Authors: Akshay Jaitly, Jon Arrizabalaga, Guanrui Li
- Local PDF: not downloaded

## Linked summary

- [[summaries/0552 - Trajectory Planning Using Safe Ellipsoidal Corridors As Projections of Orthogonal Trust Regions]]

## Concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/complex-environments|Complex Environments]]
- [[concepts/planning-that|Planning That]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Abstract

Planning collision free trajectories in complex environments remains a core challenge in robotics.
Existing corridor based planners which rely on decomposition of the free space into collision free
subsets scale poorly with environmental complexity and require explicit allocations of time windows
to trajectory segments. We introduce a new trajectory parameterization that represents trajectories
in a nonconvex collision free corridor as being in a convex cartesian product of balls. This
parameterization allows us to decouple problem size from geometric complexity of the solution and
naturally avoids explicit time allocation by allowing trajectories to evolve continuously inside
ellipsoidal corridors. Building on this representation, we formulate the Orthogonal Trust Region
Problem (Orth-TRP), a specialized convex program with separable block constraints, and develop a
solver that exploits this parallel structure and the unique structure of each parallel subproblem
for efficient optimization. Experiments on a quadrotor trajectory planning benchmark show that our
approach produces smoother trajectories and lower runtimes than state-of-the-art corridor based
planners, especially in highly complicated environments.

