---
doc_type: short
full_text: sources/0834 - G-MIXER - Geodesic Mixup-based Implicit Semantic Expansion and Explicit Semantic Re-ranking for Zero-Shot Composed Image Retrieval.md
---

# 0834. G-MIXER: Geodesic Mixup-based Implicit Semantic Expansion and Explicit Semantic Re-ranking for Zero-Shot Composed Image Retrieval

**Source type:** CVPR 2026 accepted paper
**Paper title:** G-MIXER: Geodesic Mixup-based Implicit Semantic Expansion and Explicit Semantic Re-ranking for Zero-Shot Composed Image Retrieval
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lim_G-MIXER_Geodesic_Mixup-based_Implicit_Semantic_Expansion_and_Explicit_Semantic_Re-ranking_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lim_G-MIXER_Geodesic_Mixup-based_Implicit_Semantic_Expansion_and_Explicit_Semantic_Re-ranking_CVPR_2026_paper.pdf

## Abstract-backed summary

Composed Image Retrieval (CIR) aims to retrieve target images by integrating a reference image with
a corresponding modification text. CIR requires jointly considering the explicit semantics specified
in the query and the implicit semantics embedded within its bi-modal composition. Recent
training-free Zero-Shot CIR (ZS-CIR) methods leverage Multimodal Large Language Models (MLLMs) to
generate detailed target descriptions, converting the implicit information into explicit textual
expressions. However, these methods rely heavily on the textual modality and fail to capture the
fuzzy retrieval nature that requires considering diverse combinations of candidates. This leads to
reduced diversity and accuracy in retrieval results. To address this limitation, we propose a novel
training-free method, Geodesic Mixup-based Implicit semantic eXpansion and Explicit semantic
Re-ranking for ZS-CIR (G-MIXER). G-MIXER constructs composed query features that reflect the
implicit semantics of reference image-text pairs through geodesic mixup over a range of mixup
ratios, and builds a diverse candidate set. The generated candidates are then re-ranked using
explicit semantics derived from MLLMs, improving both retrieval diversity and accuracy. Our proposed
G-MIXER achieves state-of-the-art performance across multiple ZS-CIR benchmarks, effectively
handling both implicit and explicit semantics without additional training. Our code will be
available at https://github.com/maya0395/gmixer.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Source note

- [[sources/0834 - G-MIXER - Geodesic Mixup-based Implicit Semantic Expansion and Explicit Semantic Re-ranking for Zero-Shot Composed Image Retrieval]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lim, Jiyoung, Yang, Heejae, Lee, Jee-Hyong

