---
doc_type: short
full_text: sources/1687 - HFedATM - Hierarchical Federated Domain Generalization via Optimal Transport and Regularized Mean Aggregation.md
---

# 1687. HFedATM: Hierarchical Federated Domain Generalization via Optimal Transport and Regularized Mean Aggregation

**Source type:** CVPR 2026 accepted paper
**Paper title:** HFedATM: Hierarchical Federated Domain Generalization via Optimal Transport and Regularized Mean Aggregation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nguyen_HFedATM_Hierarchical_Federated_Domain_Generalization_via_Optimal_Transport_and_Regularized_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nguyen_HFedATM_Hierarchical_Federated_Domain_Generalization_via_Optimal_Transport_and_Regularized_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated Learning (FL) is a decentralized approach where multiple clients collaboratively train a
shared global model without sharing their raw data. Despite its effectiveness, conventional FL faces
scalability challenges due to excessive computational and communication demands placed on a single
central server as the number of participating devices grows. Hierarchical Federated Learning (HFL)
addresses these issues by distributing model aggregation tasks across intermediate nodes (stations),
thereby enhancing system scalability and robustness against single points of failure. However, HFL
still suffers from a critical yet often overlooked limitation: domain shift, where data
distributions vary significantly across different clients and stations, reducing model performance
on unseen target domains. While Federated Domain Generalization (FedDG) methods have emerged to
improve robustness to domain shifts, their integration into HFL frameworks remains largely
unexplored. In this paper, we formally introduce Hierarchical Federated Domain Generalization
(HFedDG), a novel scenario designed to investigate domain shift within hierarchical architectures.
Specifically, we propose HFedATM, a hierarchical aggregation method that first aligns the
convolutional filters of models from different stations through Filter-wise Optimal Transport
Alignment and subsequently merges aligned models using a Shrinkage-aware Regularized Mean
Aggregation. Our extensive experimental evaluations demonstrate that HFedATM significantly boosts
the performance of existing FedDG baselines across multiple datasets and maintains computational and
communication efficiency. Moreover, theoretical analyses indicate that HFedATM achieves tighter
generalization error bounds compared to standard hierarchical averaging, resulting in faster
convergence and stable training behavior.

## Key concepts

- [[concepts/ai-generated-image-detection|AI-Generated Image Detection]]
- [[concepts/federated-learning|Federated Learning]]
- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/1687 - HFedATM - Hierarchical Federated Domain Generalization via Optimal Transport and Regularized Mean Aggregation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Nguyen, Thinh, Phan, Trung, Nguyen, Binh, Doan, Khoa D, Wong, Kok-Seng

