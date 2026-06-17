---
doc_type: short
full_text: sources/1939 - Energy-GS - Image Energy-guided Pose Alignment Gaussian Splatting with redesigned pose gradient flow.md
---

# 1939. Energy-GS: Image Energy-guided Pose Alignment Gaussian Splatting with redesigned pose gradient flow

**Source type:** CVPR 2026 accepted paper
**Paper title:** Energy-GS: Image Energy-guided Pose Alignment Gaussian Splatting with redesigned pose gradient flow
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gao_Energy-GS_Image_Energy-guided_Pose_Alignment_Gaussian_Splatting_with_redesigned_pose_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_Energy-GS_Image_Energy-guided_Pose_Alignment_Gaussian_Splatting_with_redesigned_pose_CVPR_2026_paper.pdf

## Abstract-backed summary

High-quality 3D scene representation in radiance fields relies on accurate camera poses which are
often difficult to acquire in real-world scenarios. An effective solution is to use RGB images for
the joint optimization of radiance fields and camera poses, an approach that has been well explored
in NeRF series methods. However, unlike NeRF, joint optimization in 3D Gaussian Splatting (3DGS)
often requires additional regularization or prior spatial knowledge to reach comparable performance.
To eliminate these dependencies, we introduce Energy-GS, a pose-aware Gaussian splatting framework
that jointly optimizes scene representation and camera poses using only RGB images. We observe that
pose gradients in joint optimization are unstable due to the point-based rendering mechanism.
Furthermore, unlike NeRF's spatial sampling framework that enables coarse-to-fine pose alignment,
rasterization-based 3DGS lacks controllable sampling and thus cannot support progressive pose
refinement. To address these challenges, we redesign the optimization strategy of Gaussian
primitives and introduce an image-energy-guided constraint that encourages progressive alignment of
camera poses. Experiments on both synthetic and real-world datasets show that Energy-GS can
effectively optimize the scene reconstruction and resolve camera pose misalignment at the same time.
Benefiting from reliance on only RGB images, we believe this work provides promising insights for
visual localization and dense mapping applications such as SLAM. The Code is available at \href
https://github.com/SkylerGao/ENGS https://github.com/SkylerGao/ENGS

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/visual-localization|Visual Localization]]
- [[concepts/visual-slam|Visual SLAM]]

## Source note

- [[sources/1939 - Energy-GS - Image Energy-guided Pose Alignment Gaussian Splatting with redesigned pose gradient flow]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gao, Yu, Su, Lutong, Huang, Ruixiang, Jiang, Tianji, Tang, Jiadong, Yue, Yufeng, Yang, Yi

