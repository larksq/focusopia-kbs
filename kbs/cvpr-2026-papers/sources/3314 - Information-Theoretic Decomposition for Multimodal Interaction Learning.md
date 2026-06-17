---
doc_type: source
venue: CVPR 2026
paper_index: 3314
---

# 3314. Information-Theoretic Decomposition for Multimodal Interaction Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Information-Theoretic_Decomposition_for_Multimodal_Interaction_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_Information-Theoretic_Decomposition_for_Multimodal_Interaction_Learning_CVPR_2026_paper.pdf
- Authors: Yang, Zequn, Wei, Yake, Ni, Haotian, Xu, Zhihao, Hu, Di
- Local PDF: not downloaded

## Linked summary

- [[summaries/3314 - Information-Theoretic Decomposition for Multimodal Interaction Learning]]

## Concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/multimodal-representation-learning|Multimodal Representation Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Multimodal learning hinges on capturing redundant, unique, and synergistic information across
modalities, which collectively constitute multimodal interactions. A critical yet underexplored
challenge is that these implicit interactions vary dynamically across samples. In this work, we
present the first systematic, information-theoretic analysis highlighting why learning these
dynamic, sample-specific interactions is critical for effective multimodal learning. Our analysis
further reveals deficits in conventional paradigms at learning these distinct interaction types:
modality ensemble approaches struggle to capture synergy, while joint learning paradigms often
under-utilize redundant information. This highlights the need for an approach that can adaptively
learn from different interaction types on a per-sample basis. To this end, we propose
Decomposition-based Multimodal Interaction Learning (DMIL), a novel paradigm that explicitly models
and learns from sample-specific interactions. First, we design a variational decomposition
architecture to isolate the constituent interaction components. Second, we employ a new learning
strategy that leverages these explicit interaction components in a fine-tuning process to achieve
comprehensive interaction learning. Extensive experiments across diverse tasks and architectures
demonstrate that DMIL consistently achieves superior performance by adapting to holistic
sample-specific interactions. Our framework is flexible and broadly applicable, establishing an
interaction-centric paradigm for multimodal learning.

