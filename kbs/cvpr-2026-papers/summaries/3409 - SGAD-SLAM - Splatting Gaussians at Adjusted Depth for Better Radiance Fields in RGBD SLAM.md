---
doc_type: short
full_text: sources/3409 - SGAD-SLAM - Splatting Gaussians at Adjusted Depth for Better Radiance Fields in RGBD SLAM.md
---

# 3409. SGAD-SLAM: Splatting Gaussians at Adjusted Depth for Better Radiance Fields in RGBD SLAM

**Source type:** CVPR 2026 accepted paper
**Paper title:** SGAD-SLAM: Splatting Gaussians at Adjusted Depth for Better Radiance Fields in RGBD SLAM
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hu_SGAD-SLAM_Splatting_Gaussians_at_Adjusted_Depth_for_Better_Radiance_Fields_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hu_SGAD-SLAM_Splatting_Gaussians_at_Adjusted_Depth_for_Better_Radiance_Fields_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has made remarkable progress in RGBD SLAM. Current methods usually use
3D Gaussians or view-tied 3D Gaussians to represent radiance fields in tracking and mapping.
However, these Gaussians are either too flexible or too limited in movements, resulting in slow
convergence or limited rendering quality. To resolve this issue, we adopt pixel-aligned Gaussians
but allow each Gaussian to adjust its position along its ray to maximize the rendering quality, even
if Gaussians are simplified to improve system scalability. To speed up the tracking, we model the
depth distribution around each pixel as a Gaussian distribution, and then use these distributions to
align each frame to the 3D scene quickly. We report our evaluations on widely used benchmarks,
justify our designs, and show advantages over the latest methods in view rendering, camera tracking,
runtime, and storage complexity. Please see our project page for code and videos at
https://machineperceptionlab.github.io/SGAD-SLAM-Project.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/slam|SLAM]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/3409 - SGAD-SLAM - Splatting Gaussians at Adjusted Depth for Better Radiance Fields in RGBD SLAM]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Hu, Pengchong, Han, Zhizhong

