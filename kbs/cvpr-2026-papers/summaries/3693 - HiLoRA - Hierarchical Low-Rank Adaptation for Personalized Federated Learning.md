---
doc_type: short
full_text: sources/3693 - HiLoRA - Hierarchical Low-Rank Adaptation for Personalized Federated Learning.md
---

# 3693. HiLoRA: Hierarchical Low-Rank Adaptation for Personalized Federated Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** HiLoRA: Hierarchical Low-Rank Adaptation for Personalized Federated Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Peng_HiLoRA_Hierarchical_Low-Rank_Adaptation_for_Personalized_Federated_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_HiLoRA_Hierarchical_Low-Rank_Adaptation_for_Personalized_Federated_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Vision Transformers (ViTs) have been widely adopted in vision tasks due to their strong
transferability. In Federated Learning (FL), where full fine-tuning is communication-heavy, Low-Rank
Adaptation (LoRA) provides an efficient and communication-friendly way to adapt ViTs. However,
existing LoRA-based federated tuning methods overlook latent client structures in real-world
settings, limiting shared representation learning and hindering effective adaptation to unseen
clients. To address this, we propose HiLoRA, a hierarchical LoRA framework that places adapters at
three levels: root, cluster, and leaf, each designed to capture global, subgroup, and
client-specific knowledge, respectively. Through cross-tier orthogonality and cascaded optimization,
HiLoRA separates update subspaces and aligns each tier with its residual personalized objective. In
particular, we develop a LoRA-Subspace Adaptive Clustering mechanism that infers latent client
groups via subspace similarity analysis, thereby facilitating knowledge sharing across structurally
aligned clients. Theoretically, we establish a tier-wise generalization analysis that supports
HiLoRA's design. Experiments on ViT backbones with CIFAR-100 and DomainNet demonstrate consistent
improvements in both personalization and generalization.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/parameter-efficient-fine-tuning|Parameter-Efficient Fine-Tuning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]
- [[concepts/unsupervised-domain-adaptation|Unsupervised Domain Adaptation]]

## Source note

- [[sources/3693 - HiLoRA - Hierarchical Low-Rank Adaptation for Personalized Federated Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Peng, Zihao, Zou, Nan, Zeng, Jiandian, Li, Guo, Chen, Ke, Li, Boyuan, Wang, Tian

