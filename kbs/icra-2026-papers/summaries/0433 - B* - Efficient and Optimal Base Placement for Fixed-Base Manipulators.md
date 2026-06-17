---
doc_type: short
full_text: sources/0433 - B* - Efficient and Optimal Base Placement for Fixed-Base Manipulators.md
---

# 0433. B*: Efficient and Optimal Base Placement for Fixed-Base Manipulators

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** B*: Efficient and Optimal Base Placement for Fixed-Base Manipulators
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.12719v3
- PDF: https://arxiv.org/pdf/2504.12719v3

## Abstract-backed summary

B* is a novel optimization framework that addresses a critical challenge in fixed-base manipulator
robotics: optimal base placement. Current methods rely on pre-computed kinematics databases
generated through sampling to search for solutions. However, they face an inherent trade-off between
solution optimality and computational efficiency when determining sampling resolution. To address
these limitations, B* unifies multiple objectives without database dependence. The framework employs
a two-layer hierarchical approach. The outer layer systematically manages terminal constraints
through progressive tightening, particularly for base mobility, enabling feasible initialization and
broad solution exploration. The inner layer addresses non-convexities in each outer-layer subproblem
through sequential local linearization, converting the original problem into tractable sequential
linear programming (SLP). Testing across multiple robot platforms demonstrates B*'s effectiveness.
The framework achieves solution optimality five orders of magnitude better than sampling-based
approaches while maintaining perfect success rates and reduced computational overhead. Operating
directly in configuration space, B* enables simultaneous path planning with customizable
optimization criteria. B* serves as a crucial initialization tool that bridges the gap between
theoretical motion planning and practical deployment, where feasible trajectory existence is
fundamental.

## Key concepts

- [[concepts/address-these|Address These]]
- [[concepts/critical-challenge|Critical Challenge]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]

## Source note

- [[sources/0433 - B* - Efficient and Optimal Base Placement for Fixed-Base Manipulators]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zihang Zhao, Leiyao Cui, Sirui Xie, Saiyao Zhang, Zhi Han, Lecheng Ruan, Yixin Zhu

