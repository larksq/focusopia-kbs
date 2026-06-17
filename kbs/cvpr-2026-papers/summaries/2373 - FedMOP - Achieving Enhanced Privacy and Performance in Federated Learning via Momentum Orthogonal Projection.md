---
doc_type: short
full_text: sources/2373 - FedMOP - Achieving Enhanced Privacy and Performance in Federated Learning via Momentum Orthogonal Projection.md
---

# 2373. FedMOP: Achieving Enhanced Privacy and Performance in Federated Learning via Momentum Orthogonal Projection

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedMOP: Achieving Enhanced Privacy and Performance in Federated Learning via Momentum Orthogonal Projection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_FedMOP_Achieving_Enhanced_Privacy_and_Performance_in_Federated_Learning_via_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_FedMOP_Achieving_Enhanced_Privacy_and_Performance_in_Federated_Learning_via_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated Learning (FL) faces a fundamental dilemma: existing defenses against gradient leakage
attacks (GLAs) invariably sacrifice model performance for privacy protection through noise injection
or gradient clip. We introduce Federated Learning with Momentum-Based Orthogonal Projection
(FedMOP), a method that simultaneously achieves strong privacy guarantees and superior model
performance. The key insight is to leverage initialization-based offset mechanisms that operate on
orthogonal dimensions. For performance enhancement, FedMOP employs gradient orthogonal projection to
counteract local drift, effectively offsetting each client's round-training initial model using
global statistical context. For privacy protection, it introduces momentum-based trajectory offset
hiding, which makes the offset vector inherently unrecoverable by constructing information barriers
through private initialization and randomized evolution. These two mechanisms are synergistic rather
than antagonistic. Theoretically, we prove convergence preservation and characterize the
computationally infeasible inverse problem faced by attackers. Extensive experiments on CIFAR-10/100
and Tiny-ImageNet demonstrate that FedMOP not only defends effectively against state-of-the-art GLAs
but also surpasses existing FL methods in both accuracy and convergence speed, validating its
ability to jointly enhance privacy and performance in FL. Codes are available at
https://github.com/zyl123456aB/FedMOP.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/machine-unlearning|Machine Unlearning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/2373 - FedMOP - Achieving Enhanced Privacy and Performance in Federated Learning via Momentum Orthogonal Projection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Yunlong, Deng, Xiaoheng, Xu, Hongyan, Qiu, Zhuohua, Hu, Xiaowen, You, Shan, Chen, Yi, Xu, Chang, Su, Xiu

