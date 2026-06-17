---
doc_type: source
venue: CVPR 2026
paper_index: 1977
---

# 1977. Reinforcing Structured Chain-of-Thought for Video Understanding

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Reinforcing_Structured_Chain-of-Thought_for_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Reinforcing_Structured_Chain-of-Thought_for_Video_Understanding_CVPR_2026_paper.pdf
- Authors: Wang, Peiyao, Xu, Haotian, Vesdapunt, Noranart, Hou, Rui, Zhang, Jingyi, Ling, Haibin, Obiednikov, Oleksandr, Zhou, Ning, Fu, Kah Kuen
- Local PDF: not downloaded

## Linked summary

- [[summaries/1977 - Reinforcing Structured Chain-of-Thought for Video Understanding]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]
- [[concepts/video-understanding|Video Understanding]]

## Abstract

Multi-modal Large Language Models (MLLMs) show promise in video understanding. However, their
reasoning often suffers from thinking drift and weak temporal comprehension, even when enhanced by
Reinforcement Learning (RL) techniques like Group Relative Policy Optimization (GRPO). Moreover,
existing RL methods usually depend on Supervised Fine-Tuning (SFT), which requires costly
Chain-of-Thought (CoT) annotation and multi-stage training, and enforces fixed reasoning paths,
limiting MLLMs' ability to generalize and potentially inducing bias. To overcome these limitations,
we introduce Summary-Driven Reinforcement Learning (SDRL), a novel single-stage RL framework that
obviates the need for SFT by utilizing a Structured CoT format: Summarize - Think - Answer. SDRL
introduces two self-supervised mechanisms integrated into the GRPO objective: 1) Consistency of
Vision Knowledge (CVK) enforces factual grounding by reducing KL divergence among generated
summaries; and 2) Dynamic Variety of Reasoning (DVR) promotes exploration by dynamically modulating
thinking diversity based on group accuracy. This novel integration effectively balances alignment
and exploration, supervising both the final answer and the reasoning process. Our method achieves
state-of-the-art performance on seven public VideoQA datasets.

