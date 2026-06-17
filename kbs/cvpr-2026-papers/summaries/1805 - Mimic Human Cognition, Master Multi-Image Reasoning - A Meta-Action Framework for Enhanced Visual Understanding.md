---
doc_type: short
full_text: sources/1805 - Mimic Human Cognition, Master Multi-Image Reasoning - A Meta-Action Framework for Enhanced Visual Understanding.md
---

# 1805. Mimic Human Cognition, Master Multi-Image Reasoning: A Meta-Action Framework for Enhanced Visual Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** Mimic Human Cognition, Master Multi-Image Reasoning: A Meta-Action Framework for Enhanced Visual Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yin_Mimic_Human_Cognition_Master_Multi-Image_Reasoning_A_Meta-Action_Framework_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yin_Mimic_Human_Cognition_Master_Multi-Image_Reasoning_A_Meta-Action_Framework_for_CVPR_2026_paper.pdf

## Abstract-backed summary

While Multimodal Large Language Models (MLLMs) excel at single-image understanding, they exhibit
significantly degraded performance in multi-image reasoning scenarios. Multi-image reasoning
presents fundamental challenges including complex inter-relationships between images and scattered
critical information across image sets. Inspired by human cognitive processes, we propose a
Cognition-Inspired Meta-Action Framework (CINEMA), which decomposes multi-image reasoning into five
structured meta-actions: Global, Focus, Hint, Think, and Answer, explicitly modeling the sequential
cognitive steps humans naturally employ. For cold-start training, we introduce a Retrieval-Based
Tree Sampling strategy that generates high-quality meta-action trajectories to bootstrap the model
with reasoning patterns. During reinforcement learning, we adopt a two-stage paradigm: an
exploration phase with Diversity-Preserving Strategy to avoid entropy collapse, followed by an
annealed exploitation phase with DAPO to gradually strengthen exploitation. To train our model, we
construct a dataset of 56k cold-start and 58k reinforcement learning instances spanning multi-image,
multi-frame, and single-image tasks. We conduct extensive evaluations on multi-image reasoning
benchmarks, video understanding benchmarks, and single-image benchmarks, achieving competitive
state-of-the-art performance on several key benchmarks. Our model surpasses GPT-4o on the MUIR and
MVMath benchmarks and notably outperforms specialized video reasoning models on video understanding
benchmarks, demonstrating the effectiveness and generalizability of our human cognition-inspired
reasoning framework.

## Key concepts

- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-reasoning|Video Reasoning]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/vision-language-action-models|Vision-Language-Action Models]]

## Source note

- [[sources/1805 - Mimic Human Cognition, Master Multi-Image Reasoning - A Meta-Action Framework for Enhanced Visual Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yin, Jianghao, Li, Qingbin, Sun, Kun, Ding, Cheng, Wang, Jie, Chen, Qin, Zhou, Jie, Wang, Nan, Li, Changqing, Wu, Pei, Xu, Jian, Yang, Zheming, He, Liang

