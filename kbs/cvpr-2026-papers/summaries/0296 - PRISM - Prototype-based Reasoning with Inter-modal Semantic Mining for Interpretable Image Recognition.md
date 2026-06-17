---
doc_type: short
full_text: sources/0296 - PRISM - Prototype-based Reasoning with Inter-modal Semantic Mining for Interpretable Image Recognition.md
---

# 0296. PRISM: Prototype-based Reasoning with Inter-modal Semantic Mining for Interpretable Image Recognition

**Source type:** CVPR 2026 accepted paper
**Paper title:** PRISM: Prototype-based Reasoning with Inter-modal Semantic Mining for Interpretable Image Recognition
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_PRISM_Prototype-based_Reasoning_with_Inter-modal_Semantic_Mining_for_Interpretable_Image_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_PRISM_Prototype-based_Reasoning_with_Inter-modal_Semantic_Mining_for_Interpretable_Image_CVPR_2026_paper.pdf

## Abstract-backed summary

Prototype-based methods enhance interpretability in image recognition by establishing intermediate
part-level prototypes to build interpretable classifiers, enabling transparent decision-making
through localized evidence and reference to prototypical examples. However, most existing methods
typically depend on unimodal visual supervision and constrain prototypes within the visual embedding
space, which inherently restricts their alignment with language-conditioned semantic
representations. In this paper, we present PRISM (Prototype-based Reasoning with Inter-modal
Semantic Mining), a framework for interpretable image recognition that leverages natural language as
an auxiliary modality to guide the learning of class-specific part prototypes. PRISM introduces an
information-theoretic attribution mechanism to extract semantically relevant image regions
conditioned on textual descriptions. By aligning attribution maps with prototype activation
patterns, PRISM implicitly anchors visual part prototypes to semantically meaningful image regions
without requiring explicit concept annotations. To promote better localization and reduce redundancy
among prototypes, we introduce a spatial compactness constraint that encourages each prototype to
attend to non-overlapping and spatially concentrated regions. Experiments on multiple fine-grained
benchmarks demonstrate that PRISM not only improves classification performance but also provides
faithful and semantically grounded visual explanations.

## Key concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/fine-grained-recognition|Fine-Grained Recognition]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/0296 - PRISM - Prototype-based Reasoning with Inter-modal Semantic Mining for Interpretable Image Recognition]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yu, Anni, Yang, Yu-Bin

