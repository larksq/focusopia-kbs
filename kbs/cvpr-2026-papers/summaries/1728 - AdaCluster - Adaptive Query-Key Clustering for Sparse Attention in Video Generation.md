---
doc_type: short
full_text: sources/1728 - AdaCluster - Adaptive Query-Key Clustering for Sparse Attention in Video Generation.md
---

# 1728. AdaCluster: Adaptive Query-Key Clustering for Sparse Attention in Video Generation

**Source type:** CVPR 2026 accepted paper
**Paper title:** AdaCluster: Adaptive Query-Key Clustering for Sparse Attention in Video Generation
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Tan_AdaCluster_Adaptive_Query-Key_Clustering_for_Sparse_Attention_in_Video_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Tan_AdaCluster_Adaptive_Query-Key_Clustering_for_Sparse_Attention_in_Video_Generation_CVPR_2026_paper.pdf

## Abstract-backed summary

Video diffusion transformers (DiTs) suffer from prohibitive inference latency due to quadratic
attention complexity. Existing sparse attention methods either overlook semantic similarity, or fail
to adapt to heterogeneous token distributions across layers, leading to model performance
degradation. We propose AdaCluster, a training-free adaptive clustering framework that accelerates
the generation of DiTs while preserving accuracy. AdaCluster applies an angle-similarity preserving
clustering method to query vectors for higher compression, and designs a euclidean-similarity
preserving clustering method for keys, covering cluster number assignment, threshold-wise adaptive
clustering, and efficient critical cluster selection. Experiments on CogVideoX-2B, HunyuanVideo, and
Wan-2.1 via one A40 GPU demonstrate up to 1.67x-4.31x speedup with negligible quality degradation.

## Key concepts

- [[concepts/diffusion-transformers|Diffusion Transformers]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/video-diffusion-models|Video Diffusion Models]]
- [[concepts/video-generation|Video Generation]]

## Source note

- [[sources/1728 - AdaCluster - Adaptive Query-Key Clustering for Sparse Attention in Video Generation]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Tan, Haoyue, Wang, Shengnan, Qiao, Yulin, Zhang, Juncheng, Bai, Youhui, Gong, Ping, Jin, Zewen, Li, Cheng

