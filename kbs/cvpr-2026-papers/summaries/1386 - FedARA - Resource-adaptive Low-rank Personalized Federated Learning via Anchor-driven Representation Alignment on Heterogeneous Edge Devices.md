---
doc_type: short
full_text: sources/1386 - FedARA - Resource-adaptive Low-rank Personalized Federated Learning via Anchor-driven Representation Alignment on Heterogeneous Edge Devices.md
---

# 1386. FedARA: Resource-adaptive Low-rank Personalized Federated Learning via Anchor-driven Representation Alignment on Heterogeneous Edge Devices

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedARA: Resource-adaptive Low-rank Personalized Federated Learning via Anchor-driven Representation Alignment on Heterogeneous Edge Devices
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhao_FedARA_Resource-adaptive_Low-rank_Personalized_Federated_Learning_via_Anchor-driven_Representation_Alignment_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhao_FedARA_Resource-adaptive_Low-rank_Personalized_Federated_Learning_via_Anchor-driven_Representation_Alignment_CVPR_2026_paper.pdf

## Abstract-backed summary

Personalized Federated Learning (PFL) has gained significant attention for enabling participating
clients to train customized personalized models on non-IID local data. However, current PFL methods
mainly suffer from two limitations: 1) Only the personalized part supports heterogeneous design,
while the shared part must remain homogeneous. 2) The semantic representations of models generated
on different clients with non-IID data characteristics inevitably tend to be inconsistent,
negatively impacting model performance. To conquer them, this paper proposes a novel
resource-adaptive personalized Federated Learning via Anchor-driven Representation Alignment
(FedARA). Concretely, we design a low-rank decomposition and reconstruction fusion scheme for shared
feature extractors based on the matrix decomposition technology, where each client can autonomously
set the rank value based on its locally available resources, controlling the complexity of
extractors and naturally reducing communication and computational costs. Moreover, to address the
inconsistency of feature spaces across clients, an anchor-driven representation consistency learning
mechanism is developed, which can guide client models to learn unified feature representations and
alleviate global knowledge forgetting, thereby improving personalized model performance. Extensive
experimental results demonstrate that our method significantly outperforms seventeen
state-of-the-art baselines in diverse heterogeneous scenarios with less communication and
computational costs.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/preference-learning|Preference Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/1386 - FedARA - Resource-adaptive Low-rank Personalized Federated Learning via Anchor-driven Representation Alignment on Heterogeneous Edge Devices]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhao, Ruonan, Wang, Zheng, Liu, Debin, Lv, Shijie, Yang, Laurence Tianruo

