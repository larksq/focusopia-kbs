---
doc_type: short
full_text: sources/1092 - Rendering Multi-Human and Multi-Object with 3D Gaussian Splatting.md
---

# 1092. Rendering Multi-Human and Multi-Object with 3D Gaussian Splatting

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Rendering Multi-Human and Multi-Object with 3D Gaussian Splatting
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.02996v2
- PDF: https://arxiv.org/pdf/2604.02996v2

## Abstract-backed summary

Reconstructing dynamic scenes with multiple interacting humans and objects from sparse-view inputs
is a critical yet challenging task, essential for creating high-fidelity digital twins for robotics
and VR/AR. This problem, which we term Multi-Human Multi-Object (MHMO) rendering, presents two
significant obstacles: achieving view-consistent representations for individual instances under
severe mutual occlusion, and explicitly modeling the complex and combinatorial dependencies that
arise from their interactions. To overcome these challenges, we propose MM-GS, a novel hierarchical
framework built upon 3D Gaussian Splatting. Our method first employs a Per-Instance Multi-View
Fusion module to establish a robust and consistent representation for each instance by aggregating
visual information across all available views. Subsequently, a Scene-Level Instance Interaction
module operates on a global scene graph to reason about relationships between all participants,
refining their attributes to capture subtle interaction effects. Extensive experiments on
challenging datasets demonstrate that our method significantly outperforms strong baselines,
producing state-of-the-art results with high-fidelity details and plausible inter-instance contacts.

## Key concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/multi-view|Multi View]]

## Source note

- [[sources/1092 - Rendering Multi-Human and Multi-Object with 3D Gaussian Splatting]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Weiquan Wang, Jun Xiao, Feifei Shao, Yi Yang, Yueting Zhuang, Long Chen

