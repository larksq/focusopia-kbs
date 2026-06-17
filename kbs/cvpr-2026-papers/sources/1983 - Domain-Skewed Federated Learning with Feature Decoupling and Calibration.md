---
doc_type: source
venue: CVPR 2026
paper_index: 1983
---

# 1983. Domain-Skewed Federated Learning with Feature Decoupling and Calibration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Domain-Skewed_Federated_Learning_with_Feature_Decoupling_and_Calibration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Domain-Skewed_Federated_Learning_with_Feature_Decoupling_and_Calibration_CVPR_2026_paper.pdf
- Authors: Wang, Huan, Shen, Jun, Yan, Jun, Pang, Guansong
- Local PDF: not downloaded

## Linked summary

- [[summaries/1983 - Domain-Skewed Federated Learning with Feature Decoupling and Calibration]]

## Concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/test-time-adaptation|Test-Time Adaptation]]

## Abstract

Federated learning (FL) allows distributed clients to collaboratively train a global model in a
privacy-preserving manner. However, one major challenge is domain skew, where clients' data
originating from diverse domains may hinder the aggregated global model from learning a consistent
representation space, resulting in poor generalizable ability in multiple domains. In this paper, we
argue that the domain skew is reflected in the domain-specific biased features of each client,
causing the local model's representations to collapse into a narrow low-dimensional subspace. We
then propose Federated Feature Decoupling and Calibration (**F^2DC**), which liberates valuable
class-relevant information by calibrating the domain-specific biased features, enabling more
consistent representations across domains. A novel component, Domain Feature Decoupler (DFD), is
first introduced in F^2DC to determine the robustness of each feature unit, thereby separating the
local features into domain-robust features and domain-related features. A Domain Feature Corrector
(DFC) is further proposed to calibrate these domain-related features by explicitly linking
discriminative signals, capturing additional class-relevant clues that complement the domain-robust
features. Finally, a domain-aware aggregation of the local models is performed to promote consensus
among clients. Empirical results on three popular multi-domain datasets demonstrate the
effectiveness of the proposed F^2DC and the contributions of its two modules.

