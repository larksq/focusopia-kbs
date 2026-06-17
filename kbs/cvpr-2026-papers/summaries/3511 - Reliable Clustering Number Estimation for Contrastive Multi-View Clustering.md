---
doc_type: short
full_text: sources/3511 - Reliable Clustering Number Estimation for Contrastive Multi-View Clustering.md
---

# 3511. Reliable Clustering Number Estimation for Contrastive Multi-View Clustering

**Source type:** CVPR 2026 accepted paper
**Paper title:** Reliable Clustering Number Estimation for Contrastive Multi-View Clustering
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhu_Reliable_Clustering_Number_Estimation_for_Contrastive_Multi-View_Clustering_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhu_Reliable_Clustering_Number_Estimation_for_Contrastive_Multi-View_Clustering_CVPR_2026_paper.pdf

## Abstract-backed summary

In recent years, contrastive multi-view clustering has achieved remarkable performance improvements.
However, existing methods still face two key challenges: (1) reliance on a predefined number of
clusters k, which is often unknown in real-world scenarios; and (2) contrastive learning might cause
representation degeneration when thecollected multiple views inherently have inconsistent semantic
information . To address these issues, we propose a novel framework--Reliable Clustering Number
Estimation for Contrastive Multi-View Clustering (RCNMC). RCNMC consists of a Semantics-Aware
Contrastive Learning module and a Reinforcement Learning-based Cluster Number Learning module.
Specifically, the Semantics-Aware Contrastive Learning module first measures the discrepancy between
pairwise representations and adaptively strengthens useful pairwise views while weakening unreliable
ones, thereby alleviating representation degeneration. The Reinforcement Learning-based Cluster
Number Learning module infers the optimal number of clusters in an unsupervised manner by using
intra-cluster and inter-cluster distances as a reward-driven strategy. The two modules complement
each other, making RCNMC more suitable for complex multi-view clustering tasks in real-world
scenarios. Extensive experiments on multiple benchmark datasets demonstrate that RCNMC significantly
outperforms existing state-of-the-art methods.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/3511 - Reliable Clustering Number Estimation for Contrastive Multi-View Clustering]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Zhu, Zhengzhong, Zhou, Pei, Bai, Lanxi, Cheng, Li, Nie, Jia, Min, Shiquan, Zhu, Jiangping

