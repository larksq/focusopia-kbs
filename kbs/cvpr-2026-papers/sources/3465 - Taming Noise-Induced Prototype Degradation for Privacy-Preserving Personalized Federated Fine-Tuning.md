---
doc_type: source
venue: CVPR 2026
paper_index: 3465
---

# 3465. Taming Noise-Induced Prototype Degradation for Privacy-Preserving Personalized Federated Fine-Tuning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Taming_Noise-Induced_Prototype_Degradation_for_Privacy-Preserving_Personalized_Federated_Fine-Tuning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Taming_Noise-Induced_Prototype_Degradation_for_Privacy-Preserving_Personalized_Federated_Fine-Tuning_CVPR_2026_paper.pdf
- Authors: Wang, Yuhua, Zhang, Qinnan, Li, Xiaodong, Zhang, Huan, Sun, Yifan, Qiu, Wangjie, Zhang, Hainan, Tong, Yongxin, Zheng, Zhiming
- Local PDF: not downloaded

## Linked summary

- [[summaries/3465 - Taming Noise-Induced Prototype Degradation for Privacy-Preserving Personalized Federated Fine-Tuning]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Abstract

Prototype-based Personalized Federated Learning (ProtoPFL) enables efficient multi-domain adaptation
by communicating compact class prototypes, but directly sharing them poses privacy risks. A common
defense involves per-example l_2 clipping before prototype computation to bound sensitivity,
followed by isotropic Gaussian noise to enforce Local Differential Privacy (LDP). However, Isotropic
Gaussian Prototype Perturbation (IGPP) typically over-perturbs discriminative dimensions and
struggles to balance the clipping threshold with representation fidelity. In this paper, we propose
VPDR, a client-side privacy plug-in that seamlessly integrates into existing ProtoPFLs. Motivated by
the observation that dimension-wise class variance reflects discriminability, we introduce
Variance-adaptive Prototype Perturbation (VPP), which allocates less noise to discriminative
subspaces, preserving semantic separability while ensuring privacy. We further develop
Distillation-guided Clipping Regularization (DCR), which enables feature norms to adaptively
concentrate near the predefined clipping threshold while maintaining prediction consistency.
Theoretical analysis shows that our groupwise mechanism provides privacy guarantees no weaker than
the isotropic baseline under the same privacy constraints. Extensive experiments on multi-domain
benchmarks demonstrate that VPDR achieves a superior privacy-utility trade-off, outperforming IGPP
in personalized federated fine-tuning without sacrificing robustness against realistic attacks.

