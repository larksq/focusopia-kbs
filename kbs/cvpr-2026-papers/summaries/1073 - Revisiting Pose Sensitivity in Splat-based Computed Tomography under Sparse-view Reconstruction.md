---
doc_type: short
full_text: sources/1073 - Revisiting Pose Sensitivity in Splat-based Computed Tomography under Sparse-view Reconstruction.md
---

# 1073. Revisiting Pose Sensitivity in Splat-based Computed Tomography under Sparse-view Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** Revisiting Pose Sensitivity in Splat-based Computed Tomography under Sparse-view Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Choi_Revisiting_Pose_Sensitivity_in_Splat-based_Computed_Tomography_under_Sparse-view_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Choi_Revisiting_Pose_Sensitivity_in_Splat-based_Computed_Tomography_under_Sparse-view_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

X-ray computed tomography (CT) reconstructs volumetric representations of objects from projection
images obtained by transmitting X-rays through a target. Recent splat-based tomography, which
represents a volume as a continuous distribution of 3D Gaussians, has demonstrated both high
reconstruction quality and fast convergence in cone-beam sparse-view CT. However, when deployed in
real CT systems with limited and non-uniform view distributions, we observe distinctive streak and
strip artifacts that are far more pronounced than in conventional reconstruction methods. Through
detailed analysis, we show that these artifacts primarily originate from pose inaccuracies in the
acquisition geometry rather than from view sparsity itself. We revisit pose sensitivity in the
splatting formulation and derive a stable gradient-based framework that jointly refines geometric
parameters during reconstruction. Our study not only identifies how pose perturbations propagate
through the differentiable projection operator but also reveals why splat-based CT is particularly
vulnerable to geometric misalignment. The resulting formulation remains lightweight and easily
integrable into existing pipelines while substantially improving reconstruction fidelity under
real-world sparse-view conditions.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/1073 - Revisiting Pose Sensitivity in Splat-based Computed Tomography under Sparse-view Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Choi, Kiseok, Cho, Hyeongjun, Kim, Inchul, Kim, Min H.

