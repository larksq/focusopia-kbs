---
doc_type: source
venue: CVPR 2026
paper_index: 233
---

# 0233. Harnessing Chain-of-Thought Reasoning in Multimodal Large Language Models for Face Anti-Spoofing

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_Harnessing_Chain-of-Thought_Reasoning_in_Multimodal_Large_Language_Models_for_Face_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_Harnessing_Chain-of-Thought_Reasoning_in_Multimodal_Large_Language_Models_for_Face_CVPR_2026_paper.pdf
- Authors: Zhang, Honglu, Fang, Zhiqin, Zhao, Ningning, Hou, Saihui, Ma, Long, Pei, Renwang, He, Zhaofeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0233 - Harnessing Chain-of-Thought Reasoning in Multimodal Large Language Models for Face Anti-Spoofing]]

## Concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]

## Abstract

Face Anti-Spoofing (FAS) typically depends on a single visual modality when defending against
presentation attacks such as print attacks, screen replays, and 3D masks, resulting in limited
generalization across devices, environments, and attack types. Meanwhile, Multimodal Large Language
Models (MLLMs) have recently achieved breakthroughs in image-text understanding and semantic
reasoning, suggesting that integrating visual and linguistic co-inference into FAS can substantially
improve both robustness and interpretability. However, the lack of a high-quality vision-language
multimodal dataset has been a critical bottleneck. To address this, we introduce FaceCoT (Face
Chain-of-Thought), the first large-scale Visual Question Answering (VQA) dataset tailored for FAS.
FaceCoT covers 14 spoofing attack types and enriches model learning with high-quality CoT VQA
annotations. Meanwhile, we develop a caption model refined via reinforcement learning to expand the
dataset and enhance annotation quality. Furthermore, we introduce a CoT-Enhanced Progressive
Learning (CEPL) strategy to better leverage the CoT data and boost model performance on FAS tasks.
Extensive experiments demonstrate that models trained with FaceCoT and CEPL outperform
state-of-the-art methods on multiple benchmark datasets.

