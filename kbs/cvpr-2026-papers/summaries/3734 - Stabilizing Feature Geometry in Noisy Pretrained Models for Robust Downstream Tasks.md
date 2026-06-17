---
doc_type: short
full_text: sources/3734 - Stabilizing Feature Geometry in Noisy Pretrained Models for Robust Downstream Tasks.md
---

# 3734. Stabilizing Feature Geometry in Noisy Pretrained Models for Robust Downstream Tasks

**Source type:** CVPR 2026 accepted paper
**Paper title:** Stabilizing Feature Geometry in Noisy Pretrained Models for Robust Downstream Tasks
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Stabilizing_Feature_Geometry_in_Noisy_Pretrained_Models_for_Robust_Downstream_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Stabilizing_Feature_Geometry_in_Noisy_Pretrained_Models_for_Robust_Downstream_CVPR_2026_paper.pdf

## Abstract-backed summary

Pretraining on large-scale data followed by fine-tuning has become a standard paradigm for visual
models. However, noise in the pretraining data can be absorbed by the model and carried into
downstream tasks, causing catastrophic inheritance. Prior studies mainly link this issue to changes
in the feature spectrum, arguing that noise reduces the strength of key feature components.
Following this view, they aim to improve transferability by amplifying these components. However,
these approaches focus only on spectral energy and implicitly assume that the feature directions
remain fixed, which does not hold in practice. In this work, we revisit this view and reveal an
overlooked effect: even mild pretraining noise can cause a clear rotation of the dominant feature
subspace, despite negligible spectral energy degradation. To quantitatively characterize this
phenomenon, we propose using the Principal Directional Angle (PDA) to measure the directional shift
between the clean and noisy models. Building on this observation, we introduce the Feature Geometry
Stabilization (FGS) framework, which aims to counteract the subspace rotation revealed by PDA by
enhancing the geometric stability of the feature space through the synergistic interaction of
perturbation consistency, variance-activation regularization, and feature consistency distillation.
Experiments across multiple visual benchmarks demonstrate the effectiveness of FGS and verify the
importance of stabilizing feature geometry to mitigate catastrophic inheritance.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]

## Source note

- [[sources/3734 - Stabilizing Feature Geometry in Noisy Pretrained Models for Robust Downstream Tasks]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Quanyu, Han, Zhongyi, Sun, Hao, Gong, Yongshun, Wang, Xiaoyan, Yin, Yilong, Li, Shuo

