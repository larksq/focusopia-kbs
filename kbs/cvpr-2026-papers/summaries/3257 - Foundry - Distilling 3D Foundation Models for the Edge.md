---
doc_type: short
full_text: sources/3257 - Foundry - Distilling 3D Foundation Models for the Edge.md
---

# 3257. Foundry: Distilling 3D Foundation Models for the Edge

**Source type:** CVPR 2026 accepted paper
**Paper title:** Foundry: Distilling 3D Foundation Models for the Edge
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Letellier_Foundry_Distilling_3D_Foundation_Models_for_the_Edge_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Letellier_Foundry_Distilling_3D_Foundation_Models_for_the_Edge_CVPR_2026_paper.pdf

## Abstract-backed summary

Foundation models pre-trained with self-supervised learning (SSL) on large-scale datasets have
become powerful general-purpose feature extractors. However, their immense size and computational
cost make them prohibitive for deployment on edge devices such as robots and AR/VR headsets.
Existing compression techniques like standard knowledge distillation create efficient `specialist'
models but sacrifice the crucial, downstream-agnostic generality that makes foundation models so
valuable.In this paper, we introduce Foundation Model Distillation (FMD), a new paradigm for
compressing large SSL models into compact, efficient, and faithful proxies that retain their
general-purpose representational power. We present Foundry, the first implementation of FMD for 3D
point clouds. Our approach, Foundry, trains a student to learn a compressed set of SuperTokens that
reconstruct the teacher's token-level representations, capturing a compact basis of its latent
space. A single distilled model maintains strong transferability across diverse downstream
tasks--classification, part segmentation, and few-shot scenarios--approaching full foundation-model
performance while using significantly fewer tokens and FLOPs, making such models more practical for
deployment on resource-constrained hardware.

## Key concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-large-multimodal-models|3D Large Multimodal Models]]
- [[concepts/knowledge-distillation|Knowledge Distillation]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Source note

- [[sources/3257 - Foundry - Distilling 3D Foundation Models for the Edge]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Letellier, Guillaume, Srivastava, Siddharth, Jurie, Frederic, Sharma, Gaurav

