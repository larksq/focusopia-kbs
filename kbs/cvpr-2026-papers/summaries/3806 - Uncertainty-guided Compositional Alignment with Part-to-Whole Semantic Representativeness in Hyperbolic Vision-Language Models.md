---
doc_type: short
full_text: sources/3806 - Uncertainty-guided Compositional Alignment with Part-to-Whole Semantic Representativeness in Hyperbolic Vision-Language Models.md
---

# 3806. Uncertainty-guided Compositional Alignment with Part-to-Whole Semantic Representativeness in Hyperbolic Vision-Language Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Uncertainty-guided Compositional Alignment with Part-to-Whole Semantic Representativeness in Hyperbolic Vision-Language Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Uncertainty-guided_Compositional_Alignment_with_Part-to-Whole_Semantic_Representativeness_in_Hyperbolic_Vision-Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Uncertainty-guided_Compositional_Alignment_with_Part-to-Whole_Semantic_Representativeness_in_Hyperbolic_Vision-Language_CVPR_2026_paper.pdf

## Abstract-backed summary

While Vision-Language Models (VLMs) have achieved remarkable performance, their Euclidean embeddings
remain limited in capturing hierarchical relationships such as part-to-whole or parent-child
structures, and often face challenges in multi-object compositional scenarios. Hyperbolic VLMs
mitigate this issue by better preserving hierarchical structures and modeling part-whole relations
(i.e., whole scene and its part images) through entailment. However, existing approaches do not
model that each part has a different level of semantic representativeness to the whole. We propose
UNcertainty-guided Compositional Hyperbolic Alignment (UNCHA) for enhancing hyperbolic VLMs. UNCHA
models part-to-whole semantic representativeness with hyperbolic uncertainty, by assigning lower
uncertainty to more representative parts and higher uncertainty to less representative ones for the
whole scene. This representativeness is then incorporated into the contrastive objective with
uncertainty-guided weights. Finally, the uncertainty is further calibrated with an entailment loss
regularized with entropy-based term. With the proposed losses, UNCHA learns hyperbolic embeddings
with more accurate part-whole ordering, capturing the underlying compositional structure in an image
and improving its understanding of complex multi-object scenes. UNCHA achieves state-of-the-art
performance on zero-shot classification, retrieval, and multi-label classification benchmarks. Our
code and models are available at: https://github.com/jeeit17/UNCHA.git.

## Key concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/3806 - Uncertainty-guided Compositional Alignment with Part-to-Whole Semantic Representativeness in Hyperbolic Vision-Language Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Hayeon, Jang, Ji Ha, Kim, Junghun James, Chun, Se Young

