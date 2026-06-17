---
doc_type: short
full_text: sources/0113 - Stein Variational Ergodic Surface Coverage with SE(3) Constraints.md
---

# 0113. Stein Variational Ergodic Surface Coverage with SE(3) Constraints

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Stein Variational Ergodic Surface Coverage with SE(3) Constraints
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.09458v3
- PDF: https://arxiv.org/pdf/2603.09458v3

## Abstract-backed summary

Surface manipulation tasks require robots to generate trajectories that comprehensively cover
complex 3D surfaces while maintaining precise end-effector poses. Existing ergodic trajectory
optimization (TO) methods demonstrate success in coverage tasks, while struggling with point-cloud
targets due to the nonconvex optimization landscapes and the inadequate handling of SE(3)
constraints in sampling-as-optimization (SAO) techniques. In this work, we introduce a
preconditioned SE(3) Stein Variational Gradient Descent (SVGD) approach for SAO ergodic trajectory
generation. Our proposed approach comprises multiple innovations. First, we reformulate point-cloud
ergodic coverage as a manifold-aware sampling problem. Second, we derive SE(3)-specific SVGD
particle updates, and, third, we develop a preconditioner to accelerate TO convergence. Our
sampling-based framework consistently identifies superior local optima compared to strong
optimization-based and SAO baselines while preserving the SE(3) geometric structure. Experiments on
a 3D point-cloud surface coverage benchmark and robotic surface drawing tasks demonstrate that our
method achieves superior coverage quality with tractable computation in our setting relative to
existing TO and SAO approaches, and is validated in real-world robot experiments.

## Key concepts

- [[concepts/end-effector|End Effector]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/point-cloud|Point Cloud]]

## Source note

- [[sources/0113 - Stein Variational Ergodic Surface Coverage with SE(3) Constraints]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiayun Li, Yufeng Jin, Sangli Teng, Dejian Gong, Georgia Chalvatzaki

