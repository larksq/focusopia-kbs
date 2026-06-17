---
doc_type: short
full_text: sources/1806 - PoseGaussian - 6D Pose Estimation for Unseen Objects via Sparse-View Object-Level 3D Gaussian Splatting.md
---

# 1806. PoseGaussian: 6D Pose Estimation for Unseen Objects via Sparse-View Object-Level 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** PoseGaussian: 6D Pose Estimation for Unseen Objects via Sparse-View Object-Level 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_PoseGaussian_6D_Pose_Estimation_for_Unseen_Objects_via_Sparse-View_Object-Level_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_PoseGaussian_6D_Pose_Estimation_for_Unseen_Objects_via_Sparse-View_Object-Level_CVPR_2026_paper.pdf

## Abstract-backed summary

6D pose estimation is a key technology in computer vision and robotic manipulation. However, many
methods remain heavily dependent on CAD models that are difficult to obtain. Object-level 3D
reconstruction provides an alternative route, and 3D Gaussian Splatting (3DGS) shows convincing
potential owing to its training and rendering efficiency. Nevertheless, under sparse reference
views, 3DGS is prone to floating artifacts and appearance overfitting, which weakens the stability
of pose estimation. We present PoseGaussian, a method for sparse-view 6D pose estimation for unseen
objects that builds on improved 3DGS. First, we use sparse RGB-D views to inject a depth structure
prior into the 3DGS initialization for stable structure, and we adopt adaptive density control,
view-warping augmentation, and joint photometric-depth supervision to reduce floaters and appearance
overfitting under sparse reference views. Next, in the pose estimation stage, we apply a two-stage
learning-guided ICP initializer that exploits geometric features to obtain a stable initial pose.
Finally, we introduce a 3DGS-based iterative pose refiner that aligns rendered and query images in
both appearance and geometry, further improving pose estimation accuracy. Experiments on LINEMOD,
GenMOP, and our real-world datasets show that PoseGaussian achieves significant improvements over
baseline methods under model-free and sparse-view settings, demonstrating strong generalization to
unseen objects and robustness to view sparsity.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/6d-pose-estimation|6D Pose Estimation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/1806 - PoseGaussian - 6D Pose Estimation for Unseen Objects via Sparse-View Object-Level 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shi, Wubin, Gai, Shaoyan, Da, Feipeng

