---
doc_type: source
venue: CVPR 2026
paper_index: 442
---

# 0442. A Faster Path to Continual Learning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_A_Faster_Path_to_Continual_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_A_Faster_Path_to_Continual_Learning_CVPR_2026_paper.pdf
- Authors: Li, Wei, Yuan, Hangjie, Zhao, Zixiang, Kang, Borui, Liu, Ziwei, Feng, Tao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0442 - A Faster Path to Continual Learning]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]

## Abstract

Continual Learning (CL) aims to train neural networks on a dynamic stream of tasks without
forgetting previously learned knowledge. Among optimization-based approaches, C-Flat has emerged as
a promising solution due to its plug-and-play nature and its ability to encourage uniformly low-loss
regions for both new and old tasks. However, C-Flat requires three additional gradient computations
per iteration, imposing substantial overhead on the optimization process. In this work, we propose
C-Flat Turbo, a faster yet stronger optimizer that significantly reduces the training cost. We show
that the gradients associated with first-order flatness contain direction-invariant components
relative to the proxy-model gradients, enabling us to skip redundant gradient computations in the
perturbed ascent steps. Moreover, we observe that these flatness-promoting gradients progressively
stabilize across tasks, which motivates a linear scheduling strategy with an adaptive trigger to
allocate larger turbo steps for later tasks. Experiments show that C-Flat Turbo is 1.0x to 1.25x
faster than C-Flat across a wide range of CL methods, while achieving comparable or even improved
accuracy.

