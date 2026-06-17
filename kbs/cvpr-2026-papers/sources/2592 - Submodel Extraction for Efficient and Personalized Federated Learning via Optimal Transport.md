---
doc_type: source
venue: CVPR 2026
paper_index: 2592
---

# 2592. Submodel Extraction for Efficient and Personalized Federated Learning via Optimal Transport

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jiang_Submodel_Extraction_for_Efficient_and_Personalized_Federated_Learning_via_Optimal_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_Submodel_Extraction_for_Efficient_and_Personalized_Federated_Learning_via_Optimal_CVPR_2026_paper.pdf
- Authors: Jiang, Zheng, He, Nan, Chen, Yiming, Sun, Lifeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/2592 - Submodel Extraction for Efficient and Personalized Federated Learning via Optimal Transport]]

## Concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/flow-matching|Flow Matching]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Abstract

Federated Learning (FL) enables collaborative model training while preserving data privacy, but its
practical deployment is hampered by system and statistical heterogeneity. While federated network
pruning offers a path to mitigate these issues, existing methods face a critical dilemma:
server-side pruning lacks personalization, whereas client-side pruning is computationally
prohibitive for resource-constrained devices. Furthermore, the pruning process itself induces
significant parametric divergence among heterogeneous submodels, destabilizing training and
hindering global convergence. To address these challenges, we propose SubFLOT, a novel framework for
server-side personalized federated pruning. SubFLOT introduces an Optimal Transport-enhanced Pruning
(OTP) module that treats historical client models as proxies for local data distributions,
formulating the pruning task as a Wasserstein distance minimization problem to generate customized
submodels without accessing raw data. Concurrently, to counteract parametric divergence, our
Scaling-based Adaptive Regularization (SAR) module adaptively penalizes a submodel's deviation from
the global model, with the penalty's strength scaled by the client's pruning rate. Comprehensive
experiments demonstrate that SubFLOT consistently and substantially outperforms state-of-the-art
methods, underscoring its potential for deploying efficient and personalized models on
resource-constrained edge devices.

