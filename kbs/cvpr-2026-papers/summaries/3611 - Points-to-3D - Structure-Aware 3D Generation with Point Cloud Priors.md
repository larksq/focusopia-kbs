---
doc_type: short
full_text: sources/3611 - Points-to-3D - Structure-Aware 3D Generation with Point Cloud Priors.md
---

# 3611. Points-to-3D: Structure-Aware 3D Generation with Point Cloud Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Points-to-3D: Structure-Aware 3D Generation with Point Cloud Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xia_Points-to-3D_Structure-Aware_3D_Generation_with_Point_Cloud_Priors_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xia_Points-to-3D_Structure-Aware_3D_Generation_with_Point_Cloud_Priors_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent progress in 3D generation has been driven largely by models conditioned on images or text,
while readily available 3D priors are still underused. In many real-world scenarios, the
visible-region point cloud are easy to obtain--from active sensors such as LiDAR or from
feed-forward predictors like VGGT--offering explicit geometric constraints that current methods fail
to exploit. In this work, we introduce Points-to-3D, a diffusion-based framework that leverages
point cloud priors for geometry-controllable 3D asset and scene generation. Built on a latent 3D
diffusion model TRELLIS, Points-to-3D first replaces pure-noise sparse structure latent
initialization with a point cloud priors tailored input formulation. A structure inpainting network,
trained within the TRELLIS framework on task-specific data designed to learn global structural
inpainting, is then used for inference with a staged sampling strategy (structural inpainting
followed by boundary refinement), completing the global geometry while preserving the visible
regions of the input priors.In practice, Points-to-3D can take either accurate point-cloud priors or
VGGT-estimated point clouds from single images as input.Experiments on both single-object and
multi-object scenarios consistently demonstrate superior performance over state-of-the-art baselines
in terms of rendering quality and geometric fidelity, highlighting the effectiveness of explicitly
embedding point-cloud priors for achieving more accurate and structurally controllable 3D
generation.

## Key concepts

- [[concepts/3d-asset-generation|3D Asset Generation]]
- [[concepts/3d-content-generation|3D Content Generation]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/3d-scene-generation|3D Scene Generation]]

## Source note

- [[sources/3611 - Points-to-3D - Structure-Aware 3D Generation with Point Cloud Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xia, Jiatong, Duan, Zicheng, van den Hengel, Anton, Liu, Lingqiao

