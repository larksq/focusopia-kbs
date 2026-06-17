---
doc_type: short
full_text: sources/4031 - STAC - Plug-and-Play Spatio-Temporal Aware Cache Compression for Streaming 3D Reconstruction.md
---

# 4031. STAC: Plug-and-Play Spatio-Temporal Aware Cache Compression for Streaming 3D Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** STAC: Plug-and-Play Spatio-Temporal Aware Cache Compression for Streaming 3D Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_STAC_Plug-and-Play_Spatio-Temporal_Aware_Cache_Compression_for_Streaming_3D_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_STAC_Plug-and-Play_Spatio-Temporal_Aware_Cache_Compression_for_Streaming_3D_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Online 3D reconstruction from streaming inputs requires both long-term temporal consistency and
efficient memory usage. Although causal variants of VGGT address this challenge through a key-value
(KV) cache mechanism, the cache grows linearly with the stream length, creating a major memory
bottleneck. Under limited memory budgets, early cache eviction significantly degrades reconstruction
quality and temporal consistency. In this work, we observe that attention in causal transformers for
3D reconstruction exhibits intrinsic spatio-temporal sparsity. Based on this insight, we propose
STAC, a Spatio-Temporally Aware Cache Compression framework for streaming 3D reconstruction with
large causal transformers. STAC consists of three key components: (1) a Working Temporal Token
Caching mechanism that preserves long-term informative tokens using decayed cumulative attention
scores; (2) a Long-term Spatial Token Caching scheme that compresses spatially redundant tokens into
voxel-aligned representations for memory-efficient storage; and (3) a Chunk-based Multi-frame
Optimization strategy that jointly processes consecutive frames to improve temporal coherence and
GPU efficiency. Extensive experiments show that STAC achieves state-of-the-art reconstruction
quality while reducing memory consumption by nearly 10x and accelerating inference by 4x,
substantially improving the scalability of real-time 3D reconstruction in streaming settings.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]
- [[concepts/token-compression|Token Compression]]

## Source note

- [[sources/4031 - STAC - Plug-and-Play Spatio-Temporal Aware Cache Compression for Streaming 3D Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Runze, Song, Yuxuan, Cai, Youcheng, Liu, Ligang

