---
doc_type: short
full_text: sources/0090 - POUR - A Provably Optimal Method for Unlearning Representation via Neural Collapse.md
---

# 0090. POUR: A Provably Optimal Method for Unlearning Representation via Neural Collapse

**Source type:** CVPR 2026 accepted paper
**Paper title:** POUR: A Provably Optimal Method for Unlearning Representation via Neural Collapse
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Le_POUR_A_Provably_Optimal_Method_for_Unlearning_Representation_via_Neural_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Le_POUR_A_Provably_Optimal_Method_for_Unlearning_Representation_via_Neural_CVPR_2026_paper.pdf

## Abstract-backed summary

In computer vision, machine unlearning aims to remove the influence of specific visual concepts or
training images without retraining from scratch. Studies show that existing approaches often modify
the classifier while leaving internal representations intact, resulting in incomplete forgetting.In
this work, we extend the notion of unlearning to the representation level, deriving a three-term
interplay between forgetting efficacy, retention fidelity, and class separation. Building on Neural
Collapse theory, we show that the orthogonal projection of a simplex Equiangular Tight Frame (ETF)
remains an ETF in a lower-dimensional space, yielding a provably optimal forgetting operator.We
further introduce the Representation Unlearning Score (RUS) to quantify representation-level
forgetting and retention fidelity. Building on this, we introduce POUR (Provably Optimal Unlearning
of Representations), a geometric projection method with closed-form (POUR-P) and feature-level
unlearning variants under a distillation scheme (POUR-D).Experiments on CIFAR-10/100 and PathMNIST
demonstrate that POUR achieves effective unlearning while preserving retained knowledge,
outperforming state-of-the-art unlearning methods on both classification-level and
representation-level metrics. Code will be released upon acceptance of the paper.

## Key concepts

- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/safety-alignment|Safety Alignment]]

## Source note

- [[sources/0090 - POUR - A Provably Optimal Method for Unlearning Representation via Neural Collapse]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Le, Anjie, Peng, Can, Liu, Yuyuan, Noble, J. Alison

