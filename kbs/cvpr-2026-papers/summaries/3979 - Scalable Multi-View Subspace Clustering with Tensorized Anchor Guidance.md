---
doc_type: short
full_text: sources/3979 - Scalable Multi-View Subspace Clustering with Tensorized Anchor Guidance.md
---

# 3979. Scalable Multi-View Subspace Clustering with Tensorized Anchor Guidance

**Source type:** CVPR 2026 accepted paper
**Paper title:** Scalable Multi-View Subspace Clustering with Tensorized Anchor Guidance
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jia_Scalable_Multi-View_Subspace_Clustering_with_Tensorized_Anchor_Guidance_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jia_Scalable_Multi-View_Subspace_Clustering_with_Tensorized_Anchor_Guidance_CVPR_2026_paper.pdf

## Abstract-backed summary

Anchor-based multi-view clustering methods have gained significant attention for their effectiveness
in handling large-scale datasets in recent years. The performance of these methods is highly
dependent on anchor quality. However, current methods neglect the interactive relationships among
cross-view anchors, failing to effectively discover and exploit consistent and complementary
information, leading to noisy or suboptimal anchor representations. In this paper, we propose a
novel scalable multi-view subspace clustering method with tensorized anchor guidance, which directly
couples anchors across views to improve clustering performance. Specifically, we construct a
third-order anchor tensor from view-specific anchors in a low-dimensional latent space. By imposing
a tensor Schatten p-norm constraint on the anchor tensor, we can explicitly capture cross-view
low-rank structure and jointly exploit consistent and complementary information among anchors.
Moreover, the tensorized anchor regularizer is independent of the number of samples, which reduces
both time and space complexity. Experimental results on seven datasets demonstrate that SMVS-TAG
achieves superior effectiveness and stability compared to state-of-the-art large-scale MVC methods.
Our code is available at https://github.com/Jiamiao2024/SMVS-TAG.

## Key concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Source note

- [[sources/3979 - Scalable Multi-View Subspace Clustering with Tensorized Anchor Guidance]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jia, Miao, Hu, Xingchen, Liu, Jiyuan, Wang, Siwei, Wang, Min, Chen, Zijian

