---
doc_type: short
full_text: sources/0582 - Geometry-Aware Control Barrier Functions for Collision Avoidance Via Bernstein Polynomial Approximations.md
---

# 0582. Geometry-Aware Control Barrier Functions for Collision Avoidance Via Bernstein Polynomial Approximations

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Geometry-Aware Control Barrier Functions for Collision Avoidance Via Bernstein Polynomial Approximations
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.30696v1
- PDF: https://arxiv.org/pdf/2605.30696v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]

## Source note

- [[sources/0582 - Geometry-Aware Control Barrier Functions for Collision Avoidance Via Bernstein Polynomial Approximations]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Siwon Jo, Yanze Zhang, Yupeng Yang, Wenhao Luo

