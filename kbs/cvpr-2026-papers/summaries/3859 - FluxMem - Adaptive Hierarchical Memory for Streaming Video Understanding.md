---
doc_type: short
full_text: sources/3859 - FluxMem - Adaptive Hierarchical Memory for Streaming Video Understanding.md
---

# 3859. FluxMem: Adaptive Hierarchical Memory for Streaming Video Understanding

**Source type:** CVPR 2026 accepted paper
**Paper title:** FluxMem: Adaptive Hierarchical Memory for Streaming Video Understanding
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Xie_FluxMem_Adaptive_Hierarchical_Memory_for_Streaming_Video_Understanding_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Xie_FluxMem_Adaptive_Hierarchical_Memory_for_Streaming_Video_Understanding_CVPR_2026_paper.pdf

## Abstract-backed summary

This paper presents FluxMem, a training-free framework for efficient streaming video understanding.
FluxMem adaptively compresses redundant visual memory through a hierarchical, two-stage design: (1)
a Temporal Adjacency Selection (TAS) module removes redundant visual tokens across adjacent frames,
and (2) a Spatial Domain Consolidation (SDC) module further merges spatially repetitive regions
within each frame into compact representations. To adapt effectively to dynamic scenes, we introduce
a self-adaptive token compression mechanism in both TAS and SDC, which automatically determines the
compression rate based on intrinsic scene statistics rather than manual tuning. Extensive
experiments demonstrate that FluxMem achieves new state-of-the-art results on existing online video
benchmarks, reaching 76.4 on StreamingBench and 67.2 on OVO-Bench under real-time settings, while
reducing latency by 69.9% and peak GPU memory by 34.5% on OVO-Bench. Furthermore, it maintains
strong offline performance, achieving 73.1 on MLVU while using 65% fewer visual tokens.

## Key concepts

- [[concepts/long-video-understanding|Long Video Understanding]]
- [[concepts/streaming-video-understanding|Streaming Video Understanding]]
- [[concepts/video-understanding|Video Understanding]]
- [[concepts/visual-token-compression|Visual Token Compression]]

## Source note

- [[sources/3859 - FluxMem - Adaptive Hierarchical Memory for Streaming Video Understanding]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Xie, Yiweng, He, Bo, Wang, Junke, Zheng, Xiangyu, Ye, Ziyi, Wu, Zuxuan

