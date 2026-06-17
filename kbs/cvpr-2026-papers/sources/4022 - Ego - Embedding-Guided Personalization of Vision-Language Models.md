---
doc_type: source
venue: CVPR 2026
paper_index: 4022
---

# 4022. Ego: Embedding-Guided Personalization of Vision-Language Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Seifi_Ego_Embedding-Guided_Personalization_of_Vision-Language_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Seifi_Ego_Embedding-Guided_Personalization_of_Vision-Language_Models_CVPR_2026_paper.pdf
- Authors: Seifi, Soroush, Gardier, Simon, Dorovatas, Vaggelis, Reino, Daniel Olmeda, Aljundi, Rahaf
- Local PDF: not downloaded

## Linked summary

- [[summaries/4022 - Ego - Embedding-Guided Personalization of Vision-Language Models]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/subject-driven-generation|Subject-Driven Generation]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

AI assistants that support humans in daily life are becoming increasingly feasible, driven by the
rapid advancements in multimodal language models. A key challenge lies in overcoming the generic
nature of these models to deliver personalized experiences. Existing approaches to personalizing
large vision language models often rely on additional training stages, which limit generality and
scalability, or on engineered pipelines with external pre-trained modules, which hinder deployment
efficiency. In this work, we propose an efficient personalization method that leverages the model's
inherent ability to capture personalized concepts. Specifically, we extract visual tokens that
predominantly represent the target concept by utilizing the model's internal attention mechanisms.
These tokens serve as a memory of that specific concept, enabling the model to recall and describe
it when it appears in test images. We conduct a comprehensive and unified evaluation of our approach
and SOTA methods across various personalization settings including single-concept, multi-concept,
and video personalization, demonstrating strong performance gains with minimal personalization
overhead.

