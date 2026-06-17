---
doc_type: short
full_text: sources/0534 - ThinkGen - Generalized Thinking for Visual Generation.md
---

# 0534. ThinkGen: Generalized Thinking for Visual Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** ThinkGen: Generalized Thinking for Visual Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiao_ThinkGen_Generalized_Thinking_for_Visual_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiao_ThinkGen_Generalized_Thinking_for_Visual_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Recent progress in Multimodal Large Language Models (MLLMs) demonstrates that Chain-of-Thought (CoT)
reasoning enables systematic solutions to complex understanding tasks. However, its extension to
generation tasks remains nascent and limited by scenario-specific mechanisms that hinder
generalization and adaptation. In this work, we present ThinkGen, the first think-driven visual
generation framework that explicitly leverages MLLM's CoT reasoning in various generation scenarios.
ThinkGen employs a decoupled architecture comprising a pretrained MLLM and a Diffusion Transformer
(DiT), wherein the MLLM generates tailored instructions based on user intent, and DiT produces
high-quality images guided by these instructions. We further propose a separable GRPO-based training
paradigm (SepGRPO), alternating reinforcement learning between the MLLM and DiT modules. This
flexible design enables joint training across diverse datasets, facilitating effective CoT reasoning
for a wide range of generative scenarios. Extensive experiments demonstrate that ThinkGen achieves
robust, state-of-the-art performance across multiple generation benchmarks.

## Key concepts

- [[concepts/chain-of-thought-reasoning|Chain-of-Thought Reasoning]]
- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/0534 - ThinkGen - Generalized Thinking for Visual Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jiao, Siyu, Lin, Yiheng, Zhong, Yujie, She, Qi, Zhou, Wei, Lan, Xiaohan, Huang, Zilong, Yu, Fei, Yu, Yingchen, Zhao, Yunqing, Zhao, Yao, Wei, Yunchao

