---
doc_type: source
venue: CVPR 2026
paper_index: 3934
---

# 3934. From Manuals to Actions: A Unified VLA Model for Chain-of-Thought Manual Generation and Robotic Manipulation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_From_Manuals_to_Actions_A_Unified_VLA_Model_for_Chain-of-Thought_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_From_Manuals_to_Actions_A_Unified_VLA_Model_for_Chain-of-Thought_CVPR_2026_paper.pdf
- Authors: Gu, Chenyang, Liu, Jiaming, Chen, Hao, Huang, Runzhong, Wuwu, Qingpo, Li, Xiaoqi, Liu, Zhuoyang, Li, Ying, Zhang, Renrui, Jia, Peng, Heng, Pheng-Ann, Zhang, Shanghang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3934 - From Manuals to Actions - A Unified VLA Model for Chain-of-Thought Manual Generation and Robotic Manipulation]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Abstract

Vision-Language-Action (VLA) models have recently emerged, demonstrating strong generalization in
robotic scene understanding and manipulation. However, when confronted with long-horizon tasks that
require defined goal states, such as LEGO assembly or object rearrangement, existing VLA models
still face challenges in coordinating long-horizon planning with precise manipulation.Therefore, we
aim to endow a VLA model with the capability to infer the "how" process from the "what" outcomes,
transforming goal states into executable procedures. In this paper, we introduce ManualVLA, a
unified VLA framework built upon a Mixture-of-Transformers (MoT) architecture, enabling coherent
collaboration between multimodal manual generation and action execution. Unlike prior VLA models
that directly map sensory inputs to actions, we first equip ManualVLA with a planning expert that
generates intermediate manuals consisting of images, visual prompts, and textual instructions.
Building upon these multimodal manuals, we design a Manual Chain-of-Thought (ManualCoT) reasoning
process that feeds them into the action expert, where each manual step provides explicit control
conditions, while its latent representation offers implicit guidance for accurate manipulation. To
alleviate the burden of data collection, we develop a high-fidelity digital-twin toolkit based on 3D
Gaussian Splatting, which automatically generates manual data for planning expert training.
ManualVLA demonstrates strong real-world performance, achieving an average success rate 32% higher
than the previous hierarchical SOTA baseline on LEGO assembly and object rearrangement tasks.

