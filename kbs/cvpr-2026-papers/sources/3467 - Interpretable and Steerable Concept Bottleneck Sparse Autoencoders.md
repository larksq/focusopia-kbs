---
doc_type: source
venue: CVPR 2026
paper_index: 3467
---

# 3467. Interpretable and Steerable Concept Bottleneck Sparse Autoencoders

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kulkarni_Interpretable_and_Steerable_Concept_Bottleneck_Sparse_Autoencoders_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kulkarni_Interpretable_and_Steerable_Concept_Bottleneck_Sparse_Autoencoders_CVPR_2026_paper.pdf
- Authors: Kulkarni, Akshay, Weng, Tsui-Wei, Narayanaswamy, Vivek, Liu, Shusen, Sakla, Wesam A., Thopalli, Kowshik
- Local PDF: not downloaded

## Linked summary

- [[summaries/3467 - Interpretable and Steerable Concept Bottleneck Sparse Autoencoders]]

## Concepts

- [[concepts/concept-bottleneck-models|Concept Bottleneck Models]]
- [[concepts/concept-based-interpretability|Concept-Based Interpretability]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]

## Abstract

Sparse autoencoders (SAEs) promise a unified approach for mechanistic interpretability, concept
discovery, and model steering in LLMs and LVLMs. However, realizing this potential requires learned
features to be both interpretable and steerable. To that end, we introduce two new computationally
inexpensive interpretability and steerability metrics for a systematic analysis of LVLM SAEs. This
uncovers two observations; (i) a majority of SAE neurons exhibit either low interpretability or low
steerability or both, rendering them ineffective for downstream use; and (ii) user-desired concepts
are often absent in the SAE, thus limiting their practical utility. To address these limitations, we
propose Concept Bottleneck Sparse Autoencoders (CB-SAE)--a novel post-hoc framework that prunes
low-utility neurons and augments the latent space with a lightweight concept bottleneck aligned to a
user-defined concept set. The resulting CB-SAE improves interpretability by +32.1% and steerability
by +14.5% across LVLMs and image generation tasks.

