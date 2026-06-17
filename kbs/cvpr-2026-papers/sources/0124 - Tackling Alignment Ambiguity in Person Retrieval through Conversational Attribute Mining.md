---
doc_type: source
venue: CVPR 2026
paper_index: 124
---

# 0124. Tackling Alignment Ambiguity in Person Retrieval through Conversational Attribute Mining

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zou_Tackling_Alignment_Ambiguity_in_Person_Retrieval_through_Conversational_Attribute_Mining_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zou_Tackling_Alignment_Ambiguity_in_Person_Retrieval_through_Conversational_Attribute_Mining_CVPR_2026_paper.pdf
- Authors: Zou, Hao, Zhang, Runqing, Ding, Jin, Zhou, Xue, Zou, Jianxiao, Cai, Mingzhu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0124 - Tackling Alignment Ambiguity in Person Retrieval through Conversational Attribute Mining]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-image-retrieval|Multimodal Image Retrieval]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-retrieval-augmented-generation|Multimodal Retrieval-Augmented Generation]]

## Abstract

Text-to-Image Person Retrieval (TIPR) aims to retrieve pedestrian images with a given natural
language description. It remains highly challenging due to the inherent ambiguity in cross-modal
alignment: existing models often struggle to capture fine-grained correspondences, and their
understanding of detailed pedestrian attributes is typically confined to partial or coarse cues,
leading to mismatched or erroneous retrieval results. To overcome this challenge, we propose CECA, a
Conversation-Enhanced Cross-modal Alignment framework. CECA strengthens the attribute correspondence
between textual and visual modalities through multimodal large language models (MLLMs)-guided
dialogue, enhances token-level alignment via a Bidirectional Cross-attention Mixer (BCM), and
stabilizes optimization with a Confidence-Aware Weighting Loss (CAWL) that reduces the impact of
low-quality conversational responses. Extensive experiments on three public benchmarks demonstrate
the superior performance and strong generalization ability of our approach.

