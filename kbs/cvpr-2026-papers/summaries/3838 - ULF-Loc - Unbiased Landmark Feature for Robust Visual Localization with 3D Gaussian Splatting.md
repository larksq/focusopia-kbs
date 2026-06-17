---
doc_type: short
full_text: sources/3838 - ULF-Loc - Unbiased Landmark Feature for Robust Visual Localization with 3D Gaussian Splatting.md
---

# 3838. ULF-Loc: Unbiased Landmark Feature for Robust Visual Localization with 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** ULF-Loc: Unbiased Landmark Feature for Robust Visual Localization with 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_ULF-Loc_Unbiased_Landmark_Feature_for_Robust_Visual_Localization_with_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_ULF-Loc_Unbiased_Landmark_Feature_for_Robust_Visual_Localization_with_3D_CVPR_2026_paper.pdf

## Abstract-backed summary

Visual localization is a core technology for augmented reality and autonomous navigation. Recent
methods combine the efficient rendering of 3D Gaussian Splatting (3DGS) with feature-based
localization. These methods rely on direct matching between 2D query features and the 3D Gaussian
feature field, but this often results in mismatches due to an inherent bias in the learned Gaussian
feature. We theoretically analyze the feature learning process in 3DGS, revealing that the widely
adopted alpha-blending optimization inherently introduces bias into 3D point features. This bias
stems from the entanglement between individual Gaussians and their neighboring Gaussians, making the
learned features unsuitable for precise matching tasks. Motivated by these findings, we propose
ULF-Loc, an unbiased landmark feature framework that replaces biased feature optimization with
geometry-weighted feature fusion. We further introduce keypoint-consensus landmark sampling to
select reliable Gaussians and local geometric consistency verification to reject mismatches caused
by rendering artifacts. On the Cambridge Landmarks dataset, ULF-Loc reduces the mean median
translation error by 17% compared to the state-of-the-art, while achieving superior efficiency with
only 1/10 the training time and 1/6 the GPU memory of STDLoc. Our code is accessible at
https://github.com/Cyril-gyd/ULF-Loc.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/visual-localization|Visual Localization]]

## Source note

- [[sources/3838 - ULF-Loc - Unbiased Landmark Feature for Robust Visual Localization with 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gu, Yingdong, Yan, Shaocheng, Zhao, Zhenjun, Kou, Yuan, Luo, Jianxin, Shi, Pengcheng, Li, Jiayuan

