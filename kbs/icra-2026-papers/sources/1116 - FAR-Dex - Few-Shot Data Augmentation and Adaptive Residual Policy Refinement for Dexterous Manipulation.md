---
doc_type: source
venue: ICRA 2026
paper_index: 1116
---

# 1116. FAR-Dex: Few-Shot Data Augmentation and Adaptive Residual Policy Refinement for Dexterous Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2603.10451v1
- PDF: https://arxiv.org/pdf/2603.10451v1
- Authors: Yushan Bai, Fulin Chen, Hongzheng Sun, Yuchuang Tong, En Li, Zhengtao Zhang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1116 - FAR-Dex - Few-Shot Data Augmentation and Adaptive Residual Policy Refinement for Dexterous Manipulation]]

## Concepts

- [[concepts/address-these-challenges|Address These Challenges]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]

## Abstract

Achieving human-like dexterous manipulation through the collaboration of multi-fingered hands with
robotic arms remains a longstanding challenge in robotics, primarily due to the scarcity of
high-quality demonstrations and the complexity of high-dimensional action spaces. To address these
challenges, we propose FAR-Dex, a hierarchical framework that integrates few-shot data augmentation
with adaptive residual refinement to enable robust and precise arm-hand coordination in dexterous
tasks. First, FAR-DexGen leverages the IsaacLab simulator to generate diverse and physically
constrained trajectories from a few demonstrations, providing a data foundation for policy training.
Second, FAR-DexRes introduces an adaptive residual module that refines policies by combining
multi-step trajectory segments with observation features, thereby enhancing accuracy and robustness
in manipulation scenarios. Experiments in both simulation and real-world demonstrate that FAR-Dex
improves data quality by 13.4% and task success rates by 7% over state-of-the-art methods. It
further achieves over 80% success in real-world tasks, enabling fine-grained dexterous manipulation
with strong positional generalization.

