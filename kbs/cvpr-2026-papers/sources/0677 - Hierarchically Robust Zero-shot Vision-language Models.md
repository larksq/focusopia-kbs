---
doc_type: source
venue: CVPR 2026
paper_index: 677
---

# 0677. Hierarchically Robust Zero-shot Vision-language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Dong_Hierarchically_Robust_Zero-shot_Vision-language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Dong_Hierarchically_Robust_Zero-shot_Vision-language_Models_CVPR_2026_paper.pdf
- Authors: Dong, Junhao, Zhang, Yifei, Zhu, Hao, Ong, Yew-Soon, Koniusz, Piotr
- Local PDF: not downloaded

## Linked summary

- [[summaries/0677 - Hierarchically Robust Zero-shot Vision-language Models]]

## Concepts

- [[concepts/adversarial-attacks|Adversarial Attacks]]
- [[concepts/compositional-zero-shot-learning|Compositional Zero-Shot Learning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Vision-Language Models (VLMs) can perform zero-shot classification but are susceptible to
adversarial attacks. While robust fine-tuning improves their robustness, existing approaches align
fixed text embeddings with an image embedding, sacrificing natural performance and robustness. A
robustness degradation also occurs when a model faces adversarial attacks targeting superclasses
(parent classes, e.g., mammal) in addition to their base (leaf) classes (e.g., cat). Thus, to
enhance adversarial robustness and leverage the inherent hierarchical properties of class space, we
propose a novel adversarial fine-tuning framework based on hierarchical embeddings and several
levels of adversarially robust alignment of image-text modalities. Additional mechanisms place
visual embeddings at the desired depth of hierarchy, and we provide a theoretical connection between
the depth of embedding in the hierarchy and the maximum viable margin size. Our model naturally
realizes several margin sizes, boosting generalization of adversaries for robustification. As
various trees with different parent labels can share the same leaf labels, we also consider aligning
over multiple trees to boost semantic variety. Experiments across several datasets are performed.

