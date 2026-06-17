---
doc_type: short
full_text: sources/2234 - BA-GS - Bayesian Adaptive Gaussian Splatting for SFM-Free 3D Reconstruction.md
---

# 2234. BA-GS: Bayesian Adaptive Gaussian Splatting for SFM-Free 3D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** BA-GS: Bayesian Adaptive Gaussian Splatting for SFM-Free 3D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_BA-GS_Bayesian_Adaptive_Gaussian_Splatting_for_SFM-Free_3D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_BA-GS_Bayesian_Adaptive_Gaussian_Splatting_for_SFM-Free_3D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

3D Gaussian Splatting (3DGS) has demonstrated exceptional performance in reconstruction and novel
view synthesis tasks. However, its reliance on Structure-from-Motion preprocessing may lead to
degraded performance under sparse-view scenarios. Recent works attempt to address this limitation by
leveraging pre-trained image matching models to generate Gaussian primitives but overlook the
probabilistic uncertainty embedded in both the initial primitive distribution and iterative position
updates. This uncertainty can accumulate and degrade reconstruction fidelity. Hence, we propose
BA-GS, a Bayesian framework that models both the global distribution and local uncertainty of
Gaussian primitives. At global initialization, a Variational Bayesian Gaussian Mixture Model
(VB-GMM) models the latent distribution of primitives, capturing region-wise density and gradient
patterns. At local refinement, an Adaptive Kalman Filter refines each primitive's position by
recursively fusing noisy gradient observations with spatial priors, dynamically adjusting its
covariance according to local uncertainty.This hierarchical Bayesian formulation effectively bridges
probabilistic distribution modeling and uncertainty-aware optimization, resulting in improved
reconstruction quality under sparse-view conditions. Experiments across multiple benchmark datasets
including Tanks and Temples, MVimgNet, and LLFF demonstrate that our method consistently outperforms
existing approaches.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/2234 - BA-GS - Bayesian Adaptive Gaussian Splatting for SFM-Free 3D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ma, Zhongjie, Lin, Di, Wang, Xin, Dong, Haotian, Wang, Chong, Wu, Dongdong, Zhang, Changqing

