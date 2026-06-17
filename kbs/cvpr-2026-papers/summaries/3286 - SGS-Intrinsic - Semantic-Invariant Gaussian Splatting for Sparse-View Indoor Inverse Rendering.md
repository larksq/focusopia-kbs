---
doc_type: short
full_text: sources/3286 - SGS-Intrinsic - Semantic-Invariant Gaussian Splatting for Sparse-View Indoor Inverse Rendering.md
---

# 3286. SGS-Intrinsic: Semantic-Invariant Gaussian Splatting for Sparse-View Indoor Inverse Rendering

**Source type:** CVPR 2026 accepted paper
**Paper title:** SGS-Intrinsic: Semantic-Invariant Gaussian Splatting for Sparse-View Indoor Inverse Rendering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Niu_SGS-Intrinsic_Semantic-Invariant_Gaussian_Splatting_for_Sparse-View_Indoor_Inverse_Rendering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Niu_SGS-Intrinsic_Semantic-Invariant_Gaussian_Splatting_for_Sparse-View_Indoor_Inverse_Rendering_CVPR_2026_paper.pdf

## Abstract-backed summary

We present SGS-Intrinsic, an indoor inverse rendering framework that works well for sparse-view
images. Unlike existing 3D Gaussian Splatting (3DGS) based methods that focus on object-centric
reconstruction and fail to work under sparse view settings, our method allows to achieve
high-quality geometry reconstruction and accurate disentanglement of material and illumination. The
core idea is to construct a dense and geometry-consistent Gaussian semantic field guided by semantic
and geometric priors, providing a reliable foundation for subsequent inverse rendering. Building
upon this, we perform material-illumination disentanglement by combining a hybrid illumination model
and material prior to effectively capture illumination-material interactions. To mitigate the impact
of cast shadows and enhance the robustness of material recovery, we introduce illumination-invariant
material constraint together with a deshadowing model. Extensive experiments on benchmark datasets
show that our method consistently improves both reconstruction fidelity and inverse rendering
quality over existing 3DGS-based inverse rendering approaches. Our code is available at
https://github.com/GrumpySloths/SGS_Intrinsic.github.io.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/inverse-rendering|Inverse Rendering]]
- [[concepts/novel-view-synthesis|Novel View Synthesis]]

## Source note

- [[sources/3286 - SGS-Intrinsic - Semantic-Invariant Gaussian Splatting for Sparse-View Indoor Inverse Rendering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Niu, Jiahao, Zheng, Rongjia, Xu, Wenju, Zheng, Wei-Shi, Zhang, Qing

