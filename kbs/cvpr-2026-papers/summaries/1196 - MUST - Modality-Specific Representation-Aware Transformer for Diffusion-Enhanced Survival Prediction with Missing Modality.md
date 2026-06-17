---
doc_type: short
full_text: sources/1196 - MUST - Modality-Specific Representation-Aware Transformer for Diffusion-Enhanced Survival Prediction with Missing Modality.md
---

# 1196. MUST: Modality-Specific Representation-Aware Transformer for Diffusion-Enhanced Survival Prediction with Missing Modality

**Source type:** CVPR 2026 accepted paper
**Paper title:** MUST: Modality-Specific Representation-Aware Transformer for Diffusion-Enhanced Survival Prediction with Missing Modality
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_MUST_Modality-Specific_Representation-Aware_Transformer_for_Diffusion-Enhanced_Survival_Prediction_with_Missing_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_MUST_Modality-Specific_Representation-Aware_Transformer_for_Diffusion-Enhanced_Survival_Prediction_with_Missing_CVPR_2026_paper.pdf

## Abstract-backed summary

Accurate survival prediction from multimodal medical data is essential for precision oncology, yet
clinical deployment faces a persistent challenge: modalities are frequently incomplete due to cost
constraints, technical limitations, or retrospective data availability. While recent methods attempt
to address missing modalities through feature alignment or joint distribution learning, they
fundamentally lack explicit modeling of the unique contributions of each modality as opposed to the
information derivable from other modalities. We propose a novel framework that explicitly decomposes
each modality's representation into modality-specific and cross-modal contextualized components
through algebraic constraints in a learned low-rank shared subspace. This decomposition enables us
to identify precisely what information is missing when a modality is absent. For the truly
modality-specific information that cannot be inferred from available modalities, we employ
conditional latent diffusion models to generate high-quality representations conditioned on
recovered shared information and learned structural priors. Extensive experiments on five TCGA
cancer datasets demonstrate that the proposed method achieves state-of-the-art performance with
complete data while maintaining robust predictions in both missing pathology and missing genomics
conditions.

## Key concepts

- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/1196 - MUST - Modality-Specific Representation-Aware Transformer for Diffusion-Enhanced Survival Prediction with Missing Modality]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Kyungwon, Hwang, Dosik

