---
doc_type: short
full_text: sources/1646 - DVAR - Dynamic Visual Autoregressive Modeling for Image Super-Resolution.md
---

# 1646. DVAR: Dynamic Visual Autoregressive Modeling for Image Super-Resolution

**Source type:** CVPR 2026 accepted paper
**Paper title:** DVAR: Dynamic Visual Autoregressive Modeling for Image Super-Resolution
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zheng_DVAR_Dynamic_Visual_Autoregressive_Modeling_for_Image_Super-Resolution_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_DVAR_Dynamic_Visual_Autoregressive_Modeling_for_Image_Super-Resolution_CVPR_2026_paper.pdf

## Abstract-backed summary

Next-scale prediction paradigm visual autoregressive (VAR) models have demonstrated significant
potential for image super-resolution. However, their practical application is constrained by a
rigid, size-specific design. This limitation stems from their reliance on memorizing fixed, absolute
scaling schedules, which necessitates a distinct model for each target resolution. We introduce
DVAR, a Dynamic Visual AutoRegressive framework that overcomes this fundamental bottleneck. Instead
of memorizing these rigid schedules, DVAR learns a canonical scaling dynamic. This dynamic
effectively decouples the logic of relative scaling from the absolute target size, thereby
preserving a single set of proportions between generative steps that can be applied uniformly to any
size. Furthermore, we introduce a dynamic sampling scheduler to mitigate the teacher-forcing problem
with negligible computational overhead. By leveraging the geometric proximity of visual tokens in
the codebook, it efficiently simulates the model's predictive error distribution to bridge the
training-inference gap. To our knowledge, DVAR is the first framework to grant VAR models
size-flexibility, breaking their one-to-one dependency on a fixed resolution. Extensive evaluations
demonstrate that DVAR achieves superior visual quality over existing Real-ISR methods, proving that
a flexible, purely autoregressive approach is a viable path to state-of-the-art image
super-resolution. Code is available at https://github.com/YuZheng9/DVAR.

## Key concepts

- [[concepts/autoregressive-generation|Autoregressive Generation]]
- [[concepts/image-restoration|Image Restoration]]
- [[concepts/image-super-resolution|Image Super-Resolution]]
- [[concepts/visual-autoregressive-models|Visual Autoregressive Models]]

## Source note

- [[sources/1646 - DVAR - Dynamic Visual Autoregressive Modeling for Image Super-Resolution]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zheng, Yu, Zhang, Kai, Zhu, Wei, Liu, Qingguo, Hu, Xiantao, Li, Jun, Yang, Jian

