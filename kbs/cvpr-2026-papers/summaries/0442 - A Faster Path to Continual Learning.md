---
doc_type: short
full_text: sources/0442 - A Faster Path to Continual Learning.md
---

# 0442. A Faster Path to Continual Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** A Faster Path to Continual Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_A_Faster_Path_to_Continual_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_A_Faster_Path_to_Continual_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/continual-learning|Continual Learning]]

## Source note

- [[sources/0442 - A Faster Path to Continual Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Li, Wei, Yuan, Hangjie, Zhao, Zixiang, Kang, Borui, Liu, Ziwei, Feng, Tao

