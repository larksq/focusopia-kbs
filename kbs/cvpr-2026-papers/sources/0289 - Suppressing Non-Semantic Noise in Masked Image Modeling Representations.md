---
doc_type: source
venue: CVPR 2026
paper_index: 289
---

# 0289. Suppressing Non-Semantic Noise in Masked Image Modeling Representations

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hjelkrem-Tan_Suppressing_Non-Semantic_Noise_in_Masked_Image_Modeling_Representations_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hjelkrem-Tan_Suppressing_Non-Semantic_Noise_in_Masked_Image_Modeling_Representations_CVPR_2026_paper.pdf
- Authors: Hjelkrem-Tan, Martine, Aasan, Marius, Chakraborty, Rwiddhi, Arteaga, Gabriel Y., Choi, Changkyu, Rivera, Adín Ramírez
- Local PDF: not downloaded

## Linked summary

- [[summaries/0289 - Suppressing Non-Semantic Noise in Masked Image Modeling Representations]]

## Concepts

- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Masked Image Modeling (MIM) has become a ubiquitous self-supervised vision paradigm. In this work,
we show that MIM objectives cause the learned representations to retain non-semantic information,
which ultimately hurts performance during inference. We introduce a model-agnostic score for
semantic invariance using Principal Component Analysis (PCA) on real and synthetic non-semantic
images. Based on this score, we propose a simple method, Semantically Orthogonal Artifact Projection
(SOAP), to directly suppress non-semantic information in patch representations, leading to
consistent improvements in zero-shot performance across various MIM-based models. SOAP is a post-hoc
suppression method, requires zero training, and can be attached to any model as a single linear
head.

