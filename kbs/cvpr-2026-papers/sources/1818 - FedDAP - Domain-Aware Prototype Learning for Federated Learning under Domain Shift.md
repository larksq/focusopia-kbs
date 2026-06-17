---
doc_type: source
venue: CVPR 2026
paper_index: 1818
---

# 1818. FedDAP: Domain-Aware Prototype Learning for Federated Learning under Domain Shift

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Le_FedDAP_Domain-Aware_Prototype_Learning_for_Federated_Learning_under_Domain_Shift_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Le_FedDAP_Domain-Aware_Prototype_Learning_for_Federated_Learning_under_Domain_Shift_CVPR_2026_paper.pdf
- Authors: Le, Huy Q., Nguyen, Loc X., Qiao, Yu, Kim, Seong Tae, Huh, Eui-Nam, Hong, Choong Seon
- Local PDF: not downloaded

## Linked summary

- [[summaries/1818 - FedDAP - Domain-Aware Prototype Learning for Federated Learning under Domain Shift]]

## Concepts

- [[concepts/domain-adaptation|Domain Adaptation]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/few-shot-learning|Few-Shot Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Abstract

Federated Learning (FL) enables decentralized model training across multiple clients without
exposing private data, making it ideal for privacy-sensitive applications. However, in real-world FL
scenarios, clients often hold data from distinct domains, leading to severe domain shift and
degraded global model performance. To address this, prototype learning has been emerged as a
promising solution, which leverages class-wise feature representations. Yet, existing methods face
two key limitations: (1) Existing prototype-based FL methods typically construct a single global
prototype per class by aggregating local prototypes from all clients without preserving domain
information. (2) Current feature-prototype alignment is domain-agnostic, forcing clients to align
with global prototypes regardless of domain origin. To address these challenges, we propose
Federated Domain-Aware Prototypes (FedDAP) to construct domain-specific global prototypes by
aggregating local client prototypes within the same domain using a similarity-weighted fusion
mechanism. These global domain-specific prototypes are then used to guide local training by aligning
local features with prototypes from the same domain, while encouraging separation from prototypes of
different domains. This dual alignment enhances domain-specific learning at the local level and
enables the global model to generalize across diverse domains. Finally, we conduct extensive
experiments on three different datasets: DomainNet, Office-10, and PACS to demonstrate the
effectiveness of our proposed framework to address the domain shift challenges.

