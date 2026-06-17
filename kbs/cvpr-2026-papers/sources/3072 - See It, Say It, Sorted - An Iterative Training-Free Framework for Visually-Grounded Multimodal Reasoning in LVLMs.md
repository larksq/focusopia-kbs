---
doc_type: source
venue: CVPR 2026
paper_index: 3072
---

# 3072. See It, Say It, Sorted: An Iterative Training-Free Framework for Visually-Grounded Multimodal Reasoning in LVLMs

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_See_It_Say_It_Sorted_An_Iterative_Training-Free_Framework_for_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_See_It_Say_It_Sorted_An_Iterative_Training-Free_Framework_for_CVPR_2026_paper.pdf
- Authors: Zhang, Yongchang, Ma, Oliver, Liu, Tianyi, Zhou, Guangquan, Chen, Yang
- Local PDF: not downloaded

## Linked summary

- [[summaries/3072 - See It, Say It, Sorted - An Iterative Training-Free Framework for Visually-Grounded Multimodal Reasoning in LVLMs]]

## Concepts

- [[concepts/large-vision-language-models|Large Vision-Language Models]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/multimodal-reasoning|Multimodal Reasoning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Abstract

Recent large vision-language models (LVLMs) have demonstrated impressive reasoning ability by
generating long chain-of-thought (CoT) responses. However, CoT reasoning in multimodal contexts is
highly vulnerable to visual hallucination propagation: once an intermediate reasoning step becomes
inconsistent with the visual evidence, subsequent steps-even if logically valid-can still lead to
incorrect final answers. Existing solutions attempt to mitigate this issue by training models to
"think with images" via reinforcement learning (RL). While effective, these methods are costly,
model-specific, and difficult to generalize across architectures. Differently, we present a
lightweight method that bypasses RL training and provides an iterative, training-free, plug-and-play
framework for visually-grounded multimodal reasoning. Our key idea is to supervise each reasoning
step at test time with visual evidence, ensuring that every decoded token is justified by
corresponding visual cues. Concretely, we construct a textual visual-evidence pool that guides the
model's reasoning generation. When existing evidence is insufficient, a visual decider module
dynamically extracts additional relevant evidence from the image based on the ongoing reasoning
context, expanding the pool until the model achieves sufficient visual certainty to terminate
reasoning and produce the final answer. Extensive experiments on multiple LVLM backbones and
benchmarks demonstrate the effectiveness of our approach. Our method achieves 16.5%-29.5%
improvements on TreeBench and 13.7% RH-AUC gains on RH-Bench, substantially reducing hallucination
rates while improving reasoning accuracy without additional training.

