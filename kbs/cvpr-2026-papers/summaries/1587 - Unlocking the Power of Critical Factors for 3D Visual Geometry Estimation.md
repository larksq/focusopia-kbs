---
doc_type: short
full_text: sources/1587 - Unlocking the Power of Critical Factors for 3D Visual Geometry Estimation.md
---

# 1587. Unlocking the Power of Critical Factors for 3D Visual Geometry Estimation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Unlocking the Power of Critical Factors for 3D Visual Geometry Estimation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xu_Unlocking_the_Power_of_Critical_Factors_for_3D_Visual_Geometry_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_Unlocking_the_Power_of_Critical_Factors_for_3D_Visual_Geometry_CVPR_2026_paper.pdf

## Abstract-backed summary

Feed-forward visual geometry estimation has recently made rapid progress. However, an important gap
remains: multi-frame models usually produce better cross-frame consistency, yet they often
underperform strong per-frame methods on single-frame accuracy. This observation motivates our
systematic investigation into the critical factors driving model performance through rigorous
ablation studies, which reveals several key insights: 1) Scaling up data diversity and quality
unlocks further performance gains even in state-of-the-art visual geometry estimation methods; 2)
Commonly adopted confidence-aware loss and gradient-based loss mechanisms may unintentionally hinder
performance; 3) Joint supervision through both per-sequence and per-frame alignment improves
results, while local region alignment surprisingly degrades performance. Furthermore, we introduce
two enhancements to integrate the advantages of optimization-based methods and high-resolution
inputs: a consistency loss function that enforces alignment between depth maps, camera parameters,
and point maps, and an efficient architectural design that leverages high-resolution information. We
integrate these designs into CARVE, a resolution-enhanced model for feed-forward visual geometry
estimation. Experiments on point cloud reconstruction, video depth estimation, and camera
pose/intrinsic estimation show that CARVE achieves strong and robust performance across diverse
benchmarks.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/depth-estimation|Depth Estimation]]

## Source note

- [[sources/1587 - Unlocking the Power of Critical Factors for 3D Visual Geometry Estimation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xu, Guangkai, Geng, Hua, Zheng, Huanyi, Yin, Songyi, Sun, Yanlong, Chen, Hao, Shen, Chunhua

