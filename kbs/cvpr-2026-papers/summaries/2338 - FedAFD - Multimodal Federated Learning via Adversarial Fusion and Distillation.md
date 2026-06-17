---
doc_type: short
full_text: sources/2338 - FedAFD - Multimodal Federated Learning via Adversarial Fusion and Distillation.md
---

# 2338. FedAFD: Multimodal Federated Learning via Adversarial Fusion and Distillation

**Source type:** CVPR 2026 accepted paper
**Paper title:** FedAFD: Multimodal Federated Learning via Adversarial Fusion and Distillation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_FedAFD_Multimodal_Federated_Learning_via_Adversarial_Fusion_and_Distillation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_FedAFD_Multimodal_Federated_Learning_via_Adversarial_Fusion_and_Distillation_CVPR_2026_paper.pdf

## Abstract-backed summary

Multimodal Federated Learning (MFL) enables clients with heterogeneous data modalities to
collaboratively train models without sharing raw data, offering a privacy-preserving framework that
leverages complementary cross-modal information. However, existing methods often overlook
personalized client performance and struggle with modality/task discrepancies, as well as model
heterogeneity. To address these challenges, we propose FedAFD, a unified MFL framework that enhances
client and server learning. On the client side, we introduce a bi-level adversarial alignment
strategy to align local and global representations within and across modalities, mitigating modality
and task gaps. We further design a granularity-aware fusion module to integrate global knowledge
into the personalized features adaptively. On the server side, to handle model heterogeneity, we
propose a similarity-guided ensemble distillation mechanism that aggregates client representations
on shared public data based on feature similarity and distills the fused knowledge into the global
model. Extensive experiments conducted under both IID and non-IID settings demonstrate that FedAFD
achieves superior performance and efficiency for both the client and the server.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/multimodal-large-language-models|Multimodal Large Language Models]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/vision-language-models|Vision-Language Models]]

## Source note

- [[sources/2338 - FedAFD - Multimodal Federated Learning via Adversarial Fusion and Distillation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Min, Ma, Junchao, Feng, Yinfu, Ding, Jiajun, Pan, Wenwen, Han, Tingting, Zheng, Qian, Kuang, Zhenzhong, Yu, Zhou

