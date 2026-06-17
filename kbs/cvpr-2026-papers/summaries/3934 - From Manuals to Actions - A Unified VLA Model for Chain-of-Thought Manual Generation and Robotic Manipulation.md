---
doc_type: short
full_text: sources/3934 - From Manuals to Actions - A Unified VLA Model for Chain-of-Thought Manual Generation and Robotic Manipulation.md
---

# 3934. From Manuals to Actions: A Unified VLA Model for Chain-of-Thought Manual Generation and Robotic Manipulation

**Source type:** CVPR 2026 accepted paper
**Paper title:** From Manuals to Actions: A Unified VLA Model for Chain-of-Thought Manual Generation and Robotic Manipulation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Gu_From_Manuals_to_Actions_A_Unified_VLA_Model_for_Chain-of-Thought_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Gu_From_Manuals_to_Actions_A_Unified_VLA_Model_for_Chain-of-Thought_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/robot-manipulation|Robot Manipulation]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/3934 - From Manuals to Actions - A Unified VLA Model for Chain-of-Thought Manual Generation and Robotic Manipulation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Gu, Chenyang, Liu, Jiaming, Chen, Hao, Huang, Runzhong, Wuwu, Qingpo, Li, Xiaoqi, Liu, Zhuoyang, Li, Ying, Zhang, Renrui, Jia, Peng, Heng, Pheng-Ann, Zhang, Shanghang

