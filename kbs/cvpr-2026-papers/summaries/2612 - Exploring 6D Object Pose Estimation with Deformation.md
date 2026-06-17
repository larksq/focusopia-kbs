---
doc_type: short
full_text: sources/2612 - Exploring 6D Object Pose Estimation with Deformation.md
---

# 2612. Exploring 6D Object Pose Estimation with Deformation

**Source type:** CVPR 2026 accepted paper
**Paper title:** Exploring 6D Object Pose Estimation with Deformation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Liu_Exploring_6D_Object_Pose_Estimation_with_Deformation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Liu_Exploring_6D_Object_Pose_Estimation_with_Deformation_CVPR_2026_paper.pdf

## Abstract-backed summary

We present DeSOPE, a large-scale dataset for 6DoF deformed objects. Most 6D object pose methods
assume rigid or articulated objects, an assumption that fails in practice as objects deviate from
their canonical shapes due to wear, impact, or deformation. To model this, we introduce the DeSOPE
dataset, which features high-fidelity 3D scans of 26 common object categories, each captured in one
canonical state and three deformed configurations, with accurate 3D registration to the canonical
mesh. Additionally, it features an RGB-D dataset with 133K frames across diverse scenarios and 665K
pose annotations produced via a semi-automatic pipeline. We begin by annotating 2D masks for each
instance, then compute initial poses using an object pose method, refine them through an
object-level SLAM system, and finally perform manual verification to produce the final annotations.
We evaluate several object pose methods and find that performance drops sharply with increasing
deformation, suggesting that robust handling of such deformations is critical for practical
applications. The project page and dataset are available at https://desope-6d.github.io/.

## Key concepts

- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/2612 - Exploring 6D Object Pose Estimation with Deformation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Liu, Zhiqiang, Song, Rui, Chuangqi, Duanmu, Li, Jiaojiao, Ferstl, David, Hu, Yinlin

