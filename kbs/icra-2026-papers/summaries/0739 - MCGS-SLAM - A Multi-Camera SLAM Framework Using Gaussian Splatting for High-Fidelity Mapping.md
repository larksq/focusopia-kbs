---
doc_type: short
full_text: sources/0739 - MCGS-SLAM - A Multi-Camera SLAM Framework Using Gaussian Splatting for High-Fidelity Mapping.md
---

# 0739. MCGS-SLAM: A Multi-Camera SLAM Framework Using Gaussian Splatting for High-Fidelity Mapping

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MCGS-SLAM: A Multi-Camera SLAM Framework Using Gaussian Splatting for High-Fidelity Mapping
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.14191v3
- PDF: https://arxiv.org/pdf/2509.14191v3

## Abstract-backed summary

Recent progress in dense SLAM has primarily targeted monocular setups, often at the expense of
robustness and geometric coverage. We present MCGS-SLAM, the first purely RGB-based multi-camera
SLAM system built on 3D Gaussian Splatting (3DGS). Unlike prior methods relying on sparse maps or
inertial data, MCGS-SLAM fuses dense RGB inputs from multiple viewpoints into a unified,
continuously optimized Gaussian map. A multi-camera bundle adjustment (MCBA) jointly refines poses
and depths via dense photometric and geometric residuals, while a scale consistency module enforces
metric alignment across views using low-rank priors. The system supports RGB input and maintains
real-time performance at large scale. Experiments on synthetic and real-world datasets show that
MCGS-SLAM consistently yields accurate trajectories and photorealistic reconstructions, usually
outperforming monocular baselines. Notably, the wide field of view from multi-camera input enables
reconstruction of side-view regions that monocular setups miss, critical for safe autonomous
operation. These results highlight the promise of multi-camera Gaussian Splatting SLAM for
high-fidelity mapping in robotics and autonomous driving.

## Key concepts

- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/gaussian-splatting-slam|Gaussian Splatting SLAM]]
- [[concepts/high-fidelity|High Fidelity]]
- [[concepts/splatting-slam|Splatting SLAM]]

## Source note

- [[sources/0739 - MCGS-SLAM - A Multi-Camera SLAM Framework Using Gaussian Splatting for High-Fidelity Mapping]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Zhihao Cao, Hanyu Wu, Li Wa Tang, Zizhou Luo, Wei Zhang, Marc Pollefeys, Zihan Zhu, Martin R. Oswald

