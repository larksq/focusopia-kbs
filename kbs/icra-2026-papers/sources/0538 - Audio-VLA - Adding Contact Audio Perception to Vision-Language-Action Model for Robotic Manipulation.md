---
doc_type: source
venue: ICRA 2026
paper_index: 538
---

# 0538. Audio-VLA: Adding Contact Audio Perception to Vision-Language-Action Model for Robotic Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2511.09958v1
- PDF: https://arxiv.org/pdf/2511.09958v1
- Authors: Xiangyi Wei, Haotian Zhang, Xinyi Cao, Siyu Xie, Weifeng Ge, Yang Li, Changbo Wang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0538 - Audio-VLA - Adding Contact Audio Perception to Vision-Language-Action Model for Robotic Manipulation]]

## Concepts

- [[concepts/action-vla|Action VLA]]
- [[concepts/language-action|Language Action]]
- [[concepts/language-action-vla|Language Action VLA]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

The Vision-Language-Action models (VLA) have achieved significant advances in robotic manipulation
recently. However, vision-only VLA models create fundamental limitations, particularly in perceiving
interactive and manipulation dynamic processes. This paper proposes Audio-VLA, a multimodal
manipulation policy that leverages contact audio to perceive contact events and dynamic process
feedback. Audio-VLA overcomes the vision-only constraints of VLA models. Additionally, this paper
introduces the Task Completion Rate (TCR) metric to systematically evaluate dynamic operational
processes. Audio-VLA employs pre-trained DINOv2 and SigLIP as visual encoders, AudioCLIP as the
audio encoder, and Llama2 as the large language model backbone. We apply LoRA fine-tuning to these
pre-trained modules to achieve robust cross-modal understanding of both visual and acoustic inputs.
A multimodal projection layer aligns features from different modalities into the same feature space.
Moreover RLBench and LIBERO simulation environments are enhanced by adding collision-based audio
generation to provide realistic sound feedback during object interactions. Since current robotic
manipulation evaluations focus on final outcomes rather than providing systematic assessment of
dynamic operational processes, the proposed TCR metric measures how well robots perceive dynamic
processes during manipulation, creating a more comprehensive evaluation metric. Extensive
experiments on LIBERO, RLBench, and two real-world tasks demonstrate Audio-VLA's superior
performance over vision-only comparative methods, while the TCR metric effectively quantifies
dynamic process perception capabilities.

