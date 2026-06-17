---
doc_type: short
full_text: sources/1081 - Disentangle-then-Align - Non-Iterative Hybrid Multimodal Image Registration via Cross-Scale Feature Disentanglement.md
---

# 1081. Disentangle-then-Align: Non-Iterative Hybrid Multimodal Image Registration via Cross-Scale Feature Disentanglement

**Source type:** CVPR 2026 accepted paper
**Paper title:** Disentangle-then-Align: Non-Iterative Hybrid Multimodal Image Registration via Cross-Scale Feature Disentanglement
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Disentangle-then-Align_Non-Iterative_Hybrid_Multimodal_Image_Registration_via_Cross-Scale_Feature_Disentanglement_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Disentangle-then-Align_Non-Iterative_Hybrid_Multimodal_Image_Registration_via_Cross-Scale_Feature_Disentanglement_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal image registration is a fundamental task and a prerequisite for downstream cross-modal
analysis. Despite recent progress in shared feature extraction and multi-scale architectures, two
key limitations remain. First, some methods use disentanglement to learn shared features but mainly
regularize the shared part, allowing modality-private cues to leak into the shared space. Second,
most multi-scale frameworks support only a single transformation type, limiting their applicability
when global misalignment and local deformation coexist. To address these issues, we formulate hybrid
multimodal registration as jointly learning a stable shared feature space and a unified hybrid
transformation. Based on this view, we propose HRNet, a Hybrid Registration Network that couples
representation disentanglement with hybrid parameter prediction. A shared backbone with
Modality-Specific Batch Normalization (MSBN) extracts multi-scale features, while a Cross-scale
Disentanglement and Adaptive Projection (CDAP) module suppresses modality-private cues and projects
shared features into a stable subspace for matching. Built on this shared space, a Hybrid Parameter
Prediction Module (HPPM) performs non-iterative coarse-to-fine estimation of global rigid parameters
and deformation fields, which are fused into a coherent deformation field. Extensive experiments on
four multimodal datasets demonstrate state-of-the-art performance on rigid and non-rigid
registration tasks. The code is available at the project website.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multimodal-image-registration|Multimodal Image Registration]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/1081 - Disentangle-then-Align - Non-Iterative Hybrid Multimodal Image Registration via Cross-Scale Feature Disentanglement]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhang, Chunlei, Xia, Jiahao, Xiao, Yun, Jiang, Bo, Zhang, Jian

