---
doc_type: source
venue: CVPR 2026
paper_index: 739
---

# 0739. Iris: Bringing Real-World Priors into Diffusion Model for Monocular Depth Estimation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cai_Iris_Bringing_Real-World_Priors_into_Diffusion_Model_for_Monocular_Depth_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cai_Iris_Bringing_Real-World_Priors_into_Diffusion_Model_for_Monocular_Depth_CVPR_2026_paper.pdf
- Authors: Cai, Xinhao, Pei, Gensheng, Sun, Zeren, Yao, Yazhou, Shen, Fumin, Wang, Wenguan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0739 - Iris - Bringing Real-World Priors into Diffusion Model for Monocular Depth Estimation]]

## Concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

In this paper, we propose Iris, a deterministic framework for Monocular Depth Estimation (MDE) that
integrates real-world priors into the diffusion model. Conventional feed-forward methods rely on
massive training data, yet still miss details. Previous diffusion-based methods leverage rich
generative priors yet struggle with synthetic-to-real domain transfer. Iris, in contrast, preserves
fine details, generalizes strongly from synthetic to real scenes, and remains efficient with limited
training data. To this end, we introduce a two-stage Priors-to-Geometry Deterministic (PGD)
schedule: the prior stage uses Spectral-Gated Distillation (SGD) to transfer low-frequency real
priors while leaving high-frequency details unconstrained, and the geometry stage applies
Spectral-Gated Consistency (SGC) to enforce high-frequency fidelity while refining with synthetic
ground truth. The two stages share weights and are executed with a high-to-low timestep schedule.
Extensive experimental results confirm that Iris achieves significant improvements in MDE
performance with strong in-the-wild generalization.

