---
doc_type: source
venue: CVPR 2026
paper_index: 1571
---

# 1571. AwareVLN: Reasoning with Self-awareness for Vision-Language Navigation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Guo_AwareVLN_Reasoning_with_Self-awareness_for_Vision-Language_Navigation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Guo_AwareVLN_Reasoning_with_Self-awareness_for_Vision-Language_Navigation_CVPR_2026_paper.pdf
- Authors: Guo, Wenxuan, Xu, Xiuwei, Liu, Yichen, Li, Xiangyu, Yin, Hang, Chen, Huangxing, Zheng, Wenzhao, Feng, Jianjiang, Zhou, Jie, Lu, Jiwen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1571 - AwareVLN - Reasoning with Self-awareness for Vision-Language Navigation]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/vision-and-language-navigation|Vision-and-Language Navigation]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/vision-language-navigation|Vision-Language Navigation]]

## Abstract

Vision-and-Language Navigation (VLN) requires an agent to ground language instructions to its own
movement within a visual environment. While state-of-the-art methods leverage the reasoning
capabilities of Vision-Language Models (VLMs) for end-to-end action prediction, they often lack an
explicit and explainable understanding of the relationships between the agent, the instruction, and
the scene. Conversely, explicitly building a scene map for heuristic planning is intuitively
appealing but relies on additional 3D sensors and hinders large-scale vision-language pre-training.
To bridge this gap, we propose AwareVLN, a novel framework that equips the navigation model with a
self-aware reasoning mechanism, enabling it to understand the agent's state and task progress in a
fully end-to-end and data-driven manner. Our approach features two key innovations: (1) a structural
reasoning module that fosters spatial and task-oriented self-awareness, and (2) an automatic data
engine with progress division for effective training. Extensive experiments on various datasets in
Habitat simulator show our AwareVLN significantly outperforms previous state-of-the-art
vision-language navigation methods. Project page: https://gwxuan.github.io/AwareVLN/.

