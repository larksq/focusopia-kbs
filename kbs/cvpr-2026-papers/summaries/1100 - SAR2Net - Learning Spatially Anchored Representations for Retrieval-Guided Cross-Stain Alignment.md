---
doc_type: short
full_text: sources/1100 - SAR2Net - Learning Spatially Anchored Representations for Retrieval-Guided Cross-Stain Alignment.md
---

# 1100. SAR2Net: Learning Spatially Anchored Representations for Retrieval-Guided Cross-Stain Alignment

**Source type:** CVPR 2026 accepted paper
**Paper title:** SAR2Net: Learning Spatially Anchored Representations for Retrieval-Guided Cross-Stain Alignment
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shen_SAR2Net_Learning_Spatially_Anchored_Representations_for_Retrieval-Guided_Cross-Stain_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_SAR2Net_Learning_Spatially_Anchored_Representations_for_Retrieval-Guided_Cross-Stain_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Achieving spatial alignment between whole-slide images (WSIs) across stains is essential for
integrating morphology and molecular information, yet it remains challenging due to extreme
resolution, tissue fragmentation, and large nonlinear deformations. Conventional registration
pipelines depend on global pre-alignment and spatial consistency, which often collapse under such
distortions. We present SAR2Net, a framework that learns spatially anchored representations and
reformulates cross-stain alignment as a region-level feature retrieval problem. Instead of
estimating explicit transformations, SAR2Net learns pointwise representations encoding the relative
spatial relationships to tissue landmarks. Given landmarks and arbitrary coordinates, it predicts
spatially anchored features that serve as deformation-invariant descriptors of tissue topology. A
two-stage retrieval framework then establishes correspondences between slides, even when global
alignment is infeasible. Experiments on biopsy-oriented HE-IHC datasets show that SAR2Net achieves
robust region-level alignment under severe tissue distortions, outperforming previous methods. Code
is available at https://github.com/Shentl/SAR2Net

## Key concepts

- [[concepts/multimodal-image-registration|Multimodal Image Registration]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]
- [[concepts/preference-learning|Preference Learning]]

## Source note

- [[sources/1100 - SAR2Net - Learning Spatially Anchored Representations for Retrieval-Guided Cross-Stain Alignment]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Shen, Tianle, Yan, Fang, Zhang, Xiaofan

