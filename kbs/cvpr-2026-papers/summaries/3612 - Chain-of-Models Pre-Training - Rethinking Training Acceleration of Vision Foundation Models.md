---
doc_type: short
full_text: sources/3612 - Chain-of-Models Pre-Training - Rethinking Training Acceleration of Vision Foundation Models.md
---

# 3612. Chain-of-Models Pre-Training: Rethinking Training Acceleration of Vision Foundation Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Chain-of-Models Pre-Training: Rethinking Training Acceleration of Vision Foundation Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Fan_Chain-of-Models_Pre-Training_Rethinking_Training_Acceleration_of_Vision_Foundation_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Fan_Chain-of-Models_Pre-Training_Rethinking_Training_Acceleration_of_Vision_Foundation_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

In this paper, we present Chain-of-Models Pre-Training (CoM-PT), a novel performance-lossless
training acceleration method for vision foundation models (VFMs). This approach fundamentally
differs from existing acceleration methods in its core motivation: rather than optimizing each model
individually, CoM-PT is designed to accelerate the training pipeline at the model family level,
scaling efficiently as the model family expands. Specifically, CoM-PT establishes a pre-training
sequence for the model family, arranged in ascending order of model size, called model chain. In
this chain, only the smallest model undergoes standard individual pre-training, while the other
models are efficiently trained through sequential inverse knowledge transfer from their smaller
predecessors by jointly reusing the knowledge in the parameter space and the feature space. As a
result, CoM-PT enables all models to achieve performance that is mostly superior to standard
individual training while significantly reducing training cost, and this is extensively validated
across 45 datasets spanning zero-shot and fine-tuning tasks. Notably, its efficient scaling property
yields a remarkable phenomenon: training more models even results in higher efficiency. For
instance, when pre-training on CC3M: i) given ViT-L as the largest model, progressively prepending
smaller models to the model chain reduces computational complexity by up to 72%; ii) within a fixed
model size range, as the VFM family scales across 3, 4, and 7 models, the acceleration ratio of
CoM-PT exhibits a striking leap: from 4.13x to 5.68x and 7.09x. Since CoM-PT is naturally agnostic
to specific pre-training paradigms, we open-source the code to spur further extensions in more
computationally intensive scenarios, such as large language model pre-training.

## Key concepts

- [[concepts/vision-foundation-models|Vision Foundation Models]]
- [[concepts/vision-language-models|Vision-Language Models]]
- [[concepts/visual-token-pruning|Visual Token Pruning]]

## Source note

- [[sources/3612 - Chain-of-Models Pre-Training - Rethinking Training Acceleration of Vision Foundation Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Fan, Jiawei, Wang, Shigeng, Li, Chao, Liu, Xiaolong, Yao, Anbang

