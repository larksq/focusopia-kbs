---
doc_type: short
full_text: sources/3976 - Dropping Anchor and Spherical Harmonics for Sparse-view Gaussian Splatting.md
---

# 3976. Dropping Anchor and Spherical Harmonics for Sparse-view Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** Dropping Anchor and Spherical Harmonics for Sparse-view Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fang_Dropping_Anchor_and_Spherical_Harmonics_for_Sparse-view_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fang_Dropping_Anchor_and_Spherical_Harmonics_for_Sparse-view_Gaussian_Splatting_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent 3D Gaussian Splatting (3DGS) dropout methods address overfitting under sparse-view conditions
by randomly nullifying Gaussian opacities. However, we identify a neighbor compensation effect in
these approaches: dropped Gaussians are often compensated by their neighbors, weakening the intended
regularization. Moreover, these methods overlook the contribution of high-degree spherical harmonic
coefficients (SH) to overfitting. To address these issues, we propose DropAnSH-GS, a novel
anchor-based dropout strategy. Rather than dropping Gaussians independently, our method randomly
selects certain Gaussians as anchors and simultaneously removes their spatial neighbors. This
effectively disrupts local redundancies and encourages the model to learn more robust, globally
informed representations. Furthermore, we extend the dropout to color attributes by randomly
dropping higher-degree SH coefficients to concentrate appearance information in lower-degree SH.
This strategy further mitigates overfitting and enables flexible post-training model compression via
SH truncation. Experimental results demonstrate that DropAnSH-GS substantially outperforms existing
dropout methods with negligible computational overhead and can be readily integrated into various
3DGS variants to enhance their performances.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]

## Source note

- [[sources/3976 - Dropping Anchor and Spherical Harmonics for Sparse-view Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fang, Shuangkang, Shen, I-Chao, Zhang, Xuanyang, Wang, Zesheng, Wang, Yufeng, Ding, Wenrui, YU, Gang, Igarashi, Takeo

