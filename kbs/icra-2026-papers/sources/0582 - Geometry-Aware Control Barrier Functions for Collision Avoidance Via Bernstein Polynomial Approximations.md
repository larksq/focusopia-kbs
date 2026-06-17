---
doc_type: source
venue: ICRA 2026
paper_index: 582
---

# 0582. Geometry-Aware Control Barrier Functions for Collision Avoidance Via Bernstein Polynomial Approximations

## Provenance

- arXiv: http://arxiv.org/abs/2605.30696v1
- PDF: https://arxiv.org/pdf/2605.30696v1
- Authors: Siwon Jo, Yanze Zhang, Yupeng Yang, Wenhao Luo
- Local PDF: not downloaded

## Linked summary

- [[summaries/0582 - Geometry-Aware Control Barrier Functions for Collision Avoidance Via Bernstein Polynomial Approximations]]

## Concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]

## Abstract

Safe navigation often relies on well-defined conditions based on the shape of robots and obstacles,
and can be challenging when they have irregular geometries. While Control Barrier Functions (CBFs)
offer an efficient mechanism to enforce safe set forward invariance, common shape surrogates (e.g.,
spheres or super-ellipsoids) either are overly conservative in unstructured scenes or require many
local primitives, which inflates constraint counts and degrades real-time performance. In this
paper, we introduce a novel geometry-aware Control Barrier Function (CBF) based on
Bernstein-Polynomial Signed Distance Fields (BP-SDFs). It provides a unified way to represent the
obstacles and robots, so as to represent the barrier function with a unified minimum distance.
Benefiting from the differentiability of the Bernstein polynomials, one can easily enforce the
control constraints in a closed loop. We validate the method's efficiency and performance to
guarantee safety in single-robot navigation and heterogeneous multi-robot collision avoidance via
simulations under different environments.

