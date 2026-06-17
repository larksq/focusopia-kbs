---
doc_type: short
full_text: sources/0279 - IDESplat - Iterative Depth Probability Estimation for Generalizable 3D Gaussian Splatting.md
---

# 0279. IDESplat: Iterative Depth Probability Estimation for Generalizable 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** IDESplat: Iterative Depth Probability Estimation for Generalizable 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Long_IDESplat_Iterative_Depth_Probability_Estimation_for_Generalizable_3D_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Long_IDESplat_Iterative_Depth_Probability_Estimation_for_Generalizable_3D_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Generalizable 3D Gaussian Splatting aims to directly predict Gaussian parameters using a
feed-forward network for scene reconstruction. Among these parameters, Gaussian means are
particularly difficult to predict, so depth is usually estimated first and then unprojected to
obtain the Gaussian sphere centers. Existing methods typically rely solely on a single warp to
estimate depth probability, which hinders their ability to fully leverage cross-view geometric cues,
resulting in unreliable and coarse depth maps. To address this limitation, we propose IDESplat,
which iteratively applies warp operations to boost depth probability estimation for accurate
Gaussian mean prediction. First, to eliminate the inherent unreliability of a single warp, we
introduce a Depth Probability Boosting Unit (DPBU) that integrates epipolar attention maps produced
by cascading warp operations in a multiplicative manner. Next, we construct an iterative depth
estimation process by stacking multiple DPBUs, progressively identifying potential depth candidates
with high likelihood. As IDESplat iteratively boosts depth probability estimates and updates the
depth candidates, the depth map is gradually refined, resulting in accurate Gaussian means. We
conduct experiments on RealEstate10K, ACID and DL3DV. IDESplat achieves outstanding reconstruction
quality and state-of-the-art performance with real-time efficiency. On RE10K, it outperforms
DepthSplat by 0.33 dB in PSNR, using only 10.7% of the parameters and 70% of the memory.
Additionally, our IDESplat improves PSNR by 2.95 dB over DepthSplat on the DTU dataset in
cross-dataset experiments, demonstrating its strong generalization ability.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Source note

- [[sources/0279 - IDESplat - Iterative Depth Probability Estimation for Generalizable 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Long, Wei, Wu, Haifeng, Jiang, Shiyin, Zhang, Jinhua, Ji, Xinchun, Gu, Shuhang

