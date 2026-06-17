---
doc_type: short
full_text: sources/0014 - Part-Level 3D Gaussian Vehicle Generation with Joint and Hinge Axis Estimation.md
---

# 0014. Part-Level 3D Gaussian Vehicle Generation with Joint and Hinge Axis Estimation

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Part-Level 3D Gaussian Vehicle Generation with Joint and Hinge Axis Estimation
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.05070v1
- PDF: https://arxiv.org/pdf/2604.05070v1

## Abstract-backed summary

Simulation is essential for autonomous driving, yet current frameworks often model vehicles as rigid
assets and fail to capture part-level articulation. With perception algorithms increasingly
leveraging dynamics such as wheel steering or door opening, realistic simulation requires animatable
vehicle representations. Existing CAD-based pipelines are limited by library coverage and fixed
templates, preventing faithful reconstruction of in-the-wild instances. We propose a generative
framework that, from a single image or sparse multi-view input, synthesizes an animatable 3D
Gaussian vehicle. Our method addresses two challenges: (i) large 3D asset generators are optimized
for static quality but not articulation, leading to distortions at part boundaries when animated;
and (ii) segmentation alone cannot provide the kinematic parameters required for motion. To overcome
this, we introduce a part-edge refinement module that enforces exclusive Gaussian ownership and a
kinematic reasoning head that predicts joint positions and hinge axes of movable parts. Together,
these components enable faithful part-aware simulation, bridging the gap between static generation
and animatable vehicle models.

## Key concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/high-level|High Level]]
- [[concepts/task-level|Task Level]]

## Source note

- [[sources/0014 - Part-Level 3D Gaussian Vehicle Generation with Joint and Hinge Axis Estimation]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Shiyao Qian, Yuan Ren, Dongfeng Bai, Bingbing Liu

