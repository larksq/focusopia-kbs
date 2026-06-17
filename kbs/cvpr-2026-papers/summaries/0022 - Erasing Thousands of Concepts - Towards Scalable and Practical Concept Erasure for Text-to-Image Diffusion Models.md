---
doc_type: short
full_text: sources/0022 - Erasing Thousands of Concepts - Towards Scalable and Practical Concept Erasure for Text-to-Image Diffusion Models.md
---

# 0022. Erasing Thousands of Concepts: Towards Scalable and Practical Concept Erasure for Text-to-Image Diffusion Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Erasing Thousands of Concepts: Towards Scalable and Practical Concept Erasure for Text-to-Image Diffusion Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Seo_Erasing_Thousands_of_Concepts_Towards_Scalable_and_Practical_Concept_Erasure_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Seo_Erasing_Thousands_of_Concepts_Towards_Scalable_and_Practical_Concept_Erasure_CVPR_2026_paper.pdf

## Abstract-backed summary

Large-scale text-to-image (T2I) diffusion models deliver remarkable visual fidelity but pose safety
risks due to their capacity to reproduce undesirable content, such as copyrighted ones. Concept
erasure has emerged as a mitigation strategy, yet existing approaches struggle to balance
scalability, precision, and robustness, which restricts their applicability to erasing only a few
hundred concepts. To address these limitations, we present Erasing Thousands of Concepts (ETC), a
scalable framework capable of erasing thousands of concepts while preserving generation quality. Our
method first models low-rank concept distributions via a Student's t-distribution Mixture Model
(tMM). It enables pin-point erasure of target concepts via affine optimal transport while preserving
others by anchoring the boundaries of target concept distributions without pre-defined anchor
concepts. We then train a Mixture-of-Experts (MoE)-based module, termed MoEraser, which removes
target embeddings while preserving the anchor embeddings. By injecting noise into the text embedding
projector and fine-tuning MoEraser for recovery, our framework achieves robustness to white-box
attack such as module removal. Extensive experiments on over 2,000 concepts across heterogeneous
domains and diffusion models demonstrate state-of-the-art scalability and precision in large-scale
concept erasure.

## Key concepts

- [[concepts/concept-erasure|Concept Erasure]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/safety-alignment|Safety Alignment]]
- [[concepts/text-to-image-generation|Text-to-Image Generation]]

## Source note

- [[sources/0022 - Erasing Thousands of Concepts - Towards Scalable and Practical Concept Erasure for Text-to-Image Diffusion Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Seo, Hoigi, Lee, Byung Hyun, Cho, Jaehyun, Lim, Sungjin, Chun, Se Young

