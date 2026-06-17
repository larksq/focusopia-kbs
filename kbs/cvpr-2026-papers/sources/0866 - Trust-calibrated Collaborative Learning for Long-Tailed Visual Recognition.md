---
doc_type: source
venue: CVPR 2026
paper_index: 866
---

# 0866. Trust-calibrated Collaborative Learning for Long-Tailed Visual Recognition

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhou_Trust-calibrated_Collaborative_Learning_for_Long-Tailed_Visual_Recognition_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Trust-calibrated_Collaborative_Learning_for_Long-Tailed_Visual_Recognition_CVPR_2026_paper.pdf
- Authors: Zhou, Hao, Luo, Tingjin
- Local PDF: not downloaded

## Linked summary

- [[summaries/0866 - Trust-calibrated Collaborative Learning for Long-Tailed Visual Recognition]]

## Concepts

- [[concepts/knowledge-distillation|Knowledge Distillation]]

## Abstract

Real-world visual recognition faces the fundamental challenge of long-tailed distributions. While
state-of-the-art methods often employ multi-expert models to address different frequency categories,
we find that the mutual knowledge distillation used in these models enhances collaboration at the
cost of introducing two critical limitations: indiscriminate knowledge transfer leads to bias
propagation, where a single expert's error can spread and contaminate others, and error
consolidation, where mutual reinforcement of incorrect predictions solidifies erroneous consensus.
To overcome these issues, we propose Trust-calibrated Collaborative Learning (TCL). Our framework
introduces the trustworthy knowledge orchestration module, which enables reliable distillation and
precise collaboration through a knowledge quality gate that blocks erroneous information and a
tail-class compensation mechanism that alleviates knowledge scarcity for tail categories.
Furthermore, we design a consensus error calibration module that suppresses consensus
high-confidence negative classes to correct collective misjudgments and steer optimization in the
right direction. Extensive experiments on five long-tailed benchmarks demonstrate that TCL achieves
the best performance, raising Top-1 accuracy on CIFAR100-LT to 58.7%, a gain of 2.4% over previous
SOTA methods.

