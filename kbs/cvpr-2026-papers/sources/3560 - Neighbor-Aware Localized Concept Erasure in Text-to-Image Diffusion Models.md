---
doc_type: source
venue: CVPR 2026
paper_index: 3560
---

# 3560. Neighbor-Aware Localized Concept Erasure in Text-to-Image Diffusion Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_Neighbor-Aware_Localized_Concept_Erasure_in_Text-to-Image_Diffusion_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_Neighbor-Aware_Localized_Concept_Erasure_in_Text-to-Image_Diffusion_Models_CVPR_2026_paper.pdf
- Authors: Shi, Zhuan, Farashah, Alireza Dehghanpour, de Vries, Rik, Farnadi, Golnoosh
- Local PDF: not downloaded

## Linked summary

- [[summaries/3560 - Neighbor-Aware Localized Concept Erasure in Text-to-Image Diffusion Models]]

## Concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Abstract

Concept erasure in text-to-image diffusion models seeks to remove undesired concepts while
preserving overall generative capability. Localized erasure methods aim to restrict edits to the
spatial region occupied by the target concept. However, we observe that suppressing a concept can
unintentionally weaken semantically related neighbor concepts, reducing fidelity in fine-grained
domains. We propose Neighbor-Aware Localized Concept Erasure (NLCE), a training-free framework
designed to better preserve neighboring concepts while removing target concepts. It operates in
three stages: (1) a spectrally-weighted embedding modulation that attenuates target concept
directions while stabilizing neighbor concept representations, (2) an attention-guided spatial gate
that identifies regions exhibiting residual concept activation, and (3) a spatially-gated hard
erasure that eliminates remaining traces only where necessary. This neighbor-aware pipeline enables
localized concept removal while maintaining the surrounding concept neighborhood structure.
Experiments on fine-grained datasets (Oxford Flowers, Stanford Dogs) show that our method
effectively removes target concepts while better preserving closely related categories. Additional
results on celebrity identity, explicit content and artistic style demonstrate robustness and
generalization to broader erasure scenarios.

