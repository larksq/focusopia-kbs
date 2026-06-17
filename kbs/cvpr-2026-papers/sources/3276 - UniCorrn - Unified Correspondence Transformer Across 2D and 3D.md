---
doc_type: source
venue: CVPR 2026
paper_index: 3276
---

# 3276. UniCorrn: Unified Correspondence Transformer Across 2D and 3D

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Goswami_UniCorrn_Unified_Correspondence_Transformer_Across_2D_and_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Goswami_UniCorrn_Unified_Correspondence_Transformer_Across_2D_and_3D_CVPR_2026_paper.pdf
- Authors: Goswami, Prajnan, Ding, Tianye, Liu, Feng, Jiang, Huaizu
- Local PDF: not downloaded

## Linked summary

- [[summaries/3276 - UniCorrn - Unified Correspondence Transformer Across 2D and 3D]]

## Concepts

- [[concepts/cross-view-correspondence|Cross-View Correspondence]]
- [[concepts/feature-matching|Feature Matching]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/visual-correspondence|Visual Correspondence]]

## Abstract

Visual correspondence across image-to-image (2D-2D), image-to-point cloud (2D-3D), and point
cloud-to-point cloud (3D-3D) geometric matching forms the foundation for numerous 3D vision tasks.
Despite sharing a similar problem structure, current methods use task-specific designs with separate
models for each modality combination. We present UniCorn, the first correspondence model with shared
weights that unifies geometric matching across all three tasks. Our key insight is that Transformer
attention naturally captures cross-modal feature similarity. We propose a dual-stream decoder that
maintains separate appearance and positional feature streams. This design enables end-to-end
learning through stack-able layers while supporting flexible query-based correspondence estimation
across heterogeneous modalities. Our architecture employs modality-specific backbones followed by
shared encoder and decoder components, trained jointly on diverse data combining pseudo point clouds
from depth maps with real 3D correspondence annotations. UniCorn achieves competitive performance on
2D-2D matching and surpasses prior state-of-the-art by 8% on 7Scenes (2D-3D) and 10% on 3DLoMatch
(3D-3D) in registration recall. Code is provided at \href https://github.com/neu-vi/UniCorrn
github.com/neu-vi/UniCorrn .

