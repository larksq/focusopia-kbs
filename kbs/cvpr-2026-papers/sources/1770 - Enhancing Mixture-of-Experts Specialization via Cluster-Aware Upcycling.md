---
doc_type: source
venue: CVPR 2026
paper_index: 1770
---

# 1770. Enhancing Mixture-of-Experts Specialization via Cluster-Aware Upcycling

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chu_Enhancing_Mixture-of-Experts_Specialization_via_Cluster-Aware_Upcycling_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chu_Enhancing_Mixture-of-Experts_Specialization_via_Cluster-Aware_Upcycling_CVPR_2026_paper.pdf
- Authors: Chu, Sanghyeok, Ahn, Pyunghwan, Song, Gwangmo, Kim, Seung Hwan, Lee, Honglak, Han, Bohyung
- Local PDF: not downloaded

## Linked summary

- [[summaries/1770 - Enhancing Mixture-of-Experts Specialization via Cluster-Aware Upcycling]]

## Concepts

- [[concepts/few-shot-semantic-segmentation|Few-Shot Semantic Segmentation]]

## Abstract

Sparse Upcycling provides an efficient way to initialize a Mixture-of-Experts (MoE) model from
pretrained dense weights instead of training from scratch. However, since all experts start from
identical weights and the router is randomly initialized, the model suffers from expert symmetry and
limited early specialization. We propose Cluster- aware Upcycling, a strategy that incorporates
semantic structure into MoE initialization. Our method first partitions the dense model's input
activations into semantic clusters. Each expert is then initialized using the subspace
representations of its corresponding cluster via truncated SVD, while setting the router's initial
weights to the cluster centroids. This cluster-aware initialization breaks expert symmetry and
encourages early specialization aligned with the data distribution. Furthermore, we introduce an
expert-ensemble self-distillation loss that stabilizes training by providing reliable routing
guidance using an ensemble teacher. When evaluated on CLIP ViT-B/32 and ViT-B/16, Cluster-aware
Upcycling consistently outperforms existing methods across both zero-shot and few-shot benchmarks.
The proposed method also produces more diverse and dis- entangled expert representations, reduces
inter-expert similarity, and leads to more confident routing behavior.

