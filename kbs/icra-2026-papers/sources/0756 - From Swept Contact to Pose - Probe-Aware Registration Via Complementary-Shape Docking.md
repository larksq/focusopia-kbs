---
doc_type: source
venue: ICRA 2026
paper_index: 756
---

# 0756. From Swept Contact to Pose: Probe-Aware Registration Via Complementary-Shape Docking

## Provenance

- arXiv: http://arxiv.org/abs/2605.21398v1
- PDF: https://arxiv.org/pdf/2605.21398v1
- Authors: Chen Chen, Yunwen Li, Yifan Xu, Xiangjie Yan, Chang Shu, Jianxia Hou, Shiji Song, Xiang Li
- Local PDF: not downloaded

## Linked summary

- [[summaries/0756 - From Swept Contact to Pose - Probe-Aware Registration Via Complementary-Shape Docking]]

## Concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/geometry-aware|Geometry Aware]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Accurate registration between a prior model and the real scene is essential for high-precision
robotic manipulation, yet optical methods suffer from long calibration chains, line-of-sight
constraints, and fabrication errors. We propose a calibration-free alternative that reformulates
contact registration as complementary-shape docking between the object and the probe's swept volume,
explicitly accounting for probe geometry and leveraging both contact and non-contact evidence. Our
solver integrates a global-to-local search via 3D FFT correlation over low-discrepancy SO(3)
samples, then followed by continuous SE(3) refinement using Lie-algebra updates and analytic contact
sensitivities. This pipeline yields efficient exploration and metric-grade convergence without
fragile point correspondences. Simulation across free-form meshes achieved sub-0.04 mm and sub-0.4°
accuracy and robustness to pose noise and contact loss. On a tooth-preparation robot, our method
attained 0.42 mm and 3.75°, outperforming an optical tracker registration while requiring no
external sensors. These results demonstrate a practical and precise registration strategy for
surgical and industrial robots.

