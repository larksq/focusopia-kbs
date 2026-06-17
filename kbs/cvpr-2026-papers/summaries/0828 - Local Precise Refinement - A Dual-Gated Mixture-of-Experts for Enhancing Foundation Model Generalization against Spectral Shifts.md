---
doc_type: short
full_text: sources/0828 - Local Precise Refinement - A Dual-Gated Mixture-of-Experts for Enhancing Foundation Model Generalization against Spectral Shifts.md
---

# 0828. Local Precise Refinement: A Dual-Gated Mixture-of-Experts for Enhancing Foundation Model Generalization against Spectral Shifts

**Source type:** CVPR 2026 accepted paper
**Paper title:** Local Precise Refinement: A Dual-Gated Mixture-of-Experts for Enhancing Foundation Model Generalization against Spectral Shifts
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Local_Precise_Refinement_A_Dual-Gated_Mixture-of-Experts_for_Enhancing_Foundation_Model_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Local_Precise_Refinement_A_Dual-Gated_Mixture-of-Experts_for_Enhancing_Foundation_Model_CVPR_2026_paper.pdf

## Abstract-backed summary

Domain Generalization Semantic Segmentation (DGSS) in spectral remote sensing is severely challenged
by spectral shifts across diverse acquisition conditions, which cause significant performance
degradation for models deployed in unseen domains. While fine-tuning foundation models is a
promising direction, existing methods employ global, homogeneous adjustments. This
"one-size-fits-all" tuning struggles with the spatial heterogeneity of land cover, causing semantic
confusion. We argue that the key to robust DGSS lies not in a single global adaptation, but in
performing fine-grained, spatially-adaptive refinement of a foundation model's features. To achieve
this, we propose SpectralMoE, a novel fine-tuning framework for DGSS. It operationalizes this
principle by utilizing a Mixture-of-Experts (MoE) architecture to perform local precise refinement
on the foundation model's features, incorporating depth features estimated from selected RGB bands
of the spectral remote sensing imagery to guide the fine-tuning process. Specifically, SpectralMoE
employs a dual-gated MoE architecture that independently routes visual and depth features to top-k
selected experts for specialized refinement, enabling modality-specific adjustments. A subsequent
cross-attention mechanism then judiciously fuses the refined structural cues into the visual stream,
mitigating semantic ambiguities caused by spectral variations. Extensive experiments show that
SpectralMoE sets a new state-of-the-art on multiple DGSS benchmarks across hyperspectral,
multispectral, and RGB remote sensing imagery.

## Key concepts

- [[concepts/earth-observation|Earth Observation]]
- [[concepts/remote-sensing|Remote Sensing]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/vision-foundation-models|Vision Foundation Models]]

## Source note

- [[sources/0828 - Local Precise Refinement - A Dual-Gated Mixture-of-Experts for Enhancing Foundation Model Generalization against Spectral Shifts]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Xi, Zhang, Maojun, Liu, Yu, Yan, Shen

