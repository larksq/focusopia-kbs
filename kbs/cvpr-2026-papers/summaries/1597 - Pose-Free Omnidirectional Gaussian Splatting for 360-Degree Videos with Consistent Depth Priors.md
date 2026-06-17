---
doc_type: short
full_text: sources/1597 - Pose-Free Omnidirectional Gaussian Splatting for 360-Degree Videos with Consistent Depth Priors.md
---

# 1597. Pose-Free Omnidirectional Gaussian Splatting for 360-Degree Videos with Consistent Depth Priors

**Source type:** CVPR 2026 accepted paper
**Paper title:** Pose-Free Omnidirectional Gaussian Splatting for 360-Degree Videos with Consistent Depth Priors
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhuang_Pose-Free_Omnidirectional_Gaussian_Splatting_for_360-Degree_Videos_with_Consistent_Depth_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhuang_Pose-Free_Omnidirectional_Gaussian_Splatting_for_360-Degree_Videos_with_Consistent_Depth_CVPR_2026_paper.pdf

## Abstract-backed summary

Omnidirectional 3D Gaussian Splatting with panoramas is a key technique for 3D scene representation,
and existing methods typically rely on slow SfM to provide camera poses and sparse points priors. In
this work, we propose a pose-free omnidirectional 3DGS method, named PFGS360, that reconstructs 3D
Gaussians from unposed omnidirectional videos. To achieve accurate camera pose estimation, we first
construct a spherical consistency-aware pose estimation module, which recovers poses by establishing
consistent 2D-3D correspondences between the reconstructed Gaussians and the unposed images using
Gaussians' internal depth priors. Besides, to enhance the fidelity of novel view synthesis, we
introduce a depth-inlier-aware densification module to extract depth inliers and Gaussian outliers
with consistent monocular depth priors, enabling efficient Gaussian densification and achieving
photorealistic novel view synthesis. The experiments show significant outperformance over existing
pose-free and pose-aware 3DGS methods on both real-world and synthetic 360-degree videos. Code is
available at https://github.com/zcq15/PFGS360.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/camera-pose-estimation|Camera Pose Estimation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/1597 - Pose-Free Omnidirectional Gaussian Splatting for 360-Degree Videos with Consistent Depth Priors]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhuang, Chuanqing, Lu, Xin, Deng, Zehui, Lu, Zhengda, Wang, Yiqun, Diao, Junqi, Xiao, Jun

