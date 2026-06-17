---
doc_type: short
full_text: sources/1607 - LangRef3DGS - Natural Language-Guided 3D Referential Segmentation from Partial Observations via 3D Gaussian Splatting.md
---

# 1607. LangRef3DGS: Natural Language-Guided 3D Referential Segmentation from Partial Observations via 3D Gaussian Splatting

**Source type:** CVPR 2026 accepted paper
**Paper title:** LangRef3DGS: Natural Language-Guided 3D Referential Segmentation from Partial Observations via 3D Gaussian Splatting
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ye_LangRef3DGS_Natural_Language-Guided_3D_Referential_Segmentation_from_Partial_Observations_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_LangRef3DGS_Natural_Language-Guided_3D_Referential_Segmentation_from_Partial_Observations_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Language-guided 3D segmentation is crucial for linking 3D perception with semantic understanding,
yet it remains vulnerable to the sparse and occluded views common in real-world RGB-D data. To
overcome this, we present a real-time framework that leverages 3D Gaussian Splatting (3DGS) to build
a semantically continuous and differentiable embedding field from partial observations. Our approach
integrates two key components: a Dirichlet Process (DP) for the adaptive discovery of novel object
categories, and a gradient low-rank mechanism that enhances class separability by reducing feature
redundancy. This combination enables robust open-vocabulary segmentation guided directly by text
prompts. Extensive experiments on challenging benchmarks demonstrate that our method achieves strong
performance, exhibiting superior accuracy, robustness to partial inputs, and a powerful capacity for
novel class discovery.Our code and models are available at https://github.com/Tap12345/LangGS.

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/open-vocabulary-segmentation|Open-Vocabulary Segmentation]]
- [[concepts/sparse-view-3d-reconstruction|Sparse-View 3D Reconstruction]]

## Source note

- [[sources/1607 - LangRef3DGS - Natural Language-Guided 3D Referential Segmentation from Partial Observations via 3D Gaussian Splatting]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Ye, Xulun, Zhang, Qin, Zhou, Kun

