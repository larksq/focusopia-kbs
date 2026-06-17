---
doc_type: short
full_text: sources/0516 - Weakly-Supervised Learning for Physics-Informed Neural Motion Planning Via Sparse Roadmap.md
---

# 0516. Weakly-Supervised Learning for Physics-Informed Neural Motion Planning Via Sparse Roadmap

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Weakly-Supervised Learning for Physics-Informed Neural Motion Planning Via Sparse Roadmap
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.13204v1
- PDF: https://arxiv.org/pdf/2604.13204v1

## Abstract-backed summary

The motion planning problem requires finding a collision-free path between start and goal
configurations in high-dimensional, cluttered spaces. Recent learning-based methods offer promising
solutions, with self-supervised physics-informed approaches such as Neural Time Fields (NTFields)
solving the Eikonal equation to learn value functions without expert demonstrations. However,
existing physics-informed methods struggle to scale in complex, multi-room environments, where
simply increasing the number of samples cannot resolve local minima or guarantee global consistency.
We propose Hierarchical Neural Time Fields (H-NTFields), a weakly-supervised framework that combines
weak supervision from sparse roadmaps with physics-informed PDE regularization. The roadmap provides
global topological anchors through upper and lower bounds on travel times, while PDE losses enforce
local geometric fidelity and obstacle-aware propagation. Experiments on 18 Gibson environments and
real robotic platforms show that H-NTFields substantially improves robustness over prior
physics-informed methods, while enabling fast amortized inference through a continuous value
representation.

## Key concepts

- [[concepts/aware-motion|Aware Motion]]
- [[concepts/motion-planning|Motion Planning]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/physics-informed|Physics Informed]]

## Source note

- [[sources/0516 - Weakly-Supervised Learning for Physics-Informed Neural Motion Planning Via Sparse Roadmap]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Ruiqi Ni, Yuchen Liu, Ahmed H. Qureshi

