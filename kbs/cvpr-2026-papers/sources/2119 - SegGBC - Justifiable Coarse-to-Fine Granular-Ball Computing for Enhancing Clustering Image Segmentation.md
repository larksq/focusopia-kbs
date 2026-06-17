---
doc_type: source
venue: CVPR 2026
paper_index: 2119
---

# 2119. SegGBC: Justifiable Coarse-to-Fine Granular-Ball Computing for Enhancing Clustering Image Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chong_SegGBC_Justifiable_Coarse-to-Fine_Granular-Ball_Computing_for_Enhancing_Clustering_Image_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chong_SegGBC_Justifiable_Coarse-to-Fine_Granular-Ball_Computing_for_Enhancing_Clustering_Image_Segmentation_CVPR_2026_paper.pdf
- Authors: Chong, Qianpeng, Zeng, Wenyi, Shen, Xiuxuan, Li, Jiajie, Yin, Qian, Zheng, Xin
- Local PDF: not downloaded

## Linked summary

- [[summaries/2119 - SegGBC - Justifiable Coarse-to-Fine Granular-Ball Computing for Enhancing Clustering Image Segmentation]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/document-understanding|Document Understanding]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

As an emerging multi-granularity clustering paradigm, granular-ball computing (GBC) hierarchically
represents samples through granular-balls (GBs) to capture compact, multi-scale features.
Nevertheless, its effective application to clustering-based segmentation methods (CSMs) remains
challenging due to two key issues: representing intrinsic uncertainties and defining a justifiable,
semantics-aware quality criterion. To address them, the first segmentation framework based on GBC
(SegGBC) is proposed to alleviate the single-granularity limitation of existing CSMs. Concretely, we
leverage intuitionistic fuzzy sets (IFS) to explicitly quantify image uncertainty: membership and
non-membership encode evidence, and the IFS hesitation degree models residual ambiguity. In
addition, a semantic compactness metric criterion (SCM_GB) is designed to characterize semantic
information by considering the "stable region" in conjunction with the overall density of GBs. The
proposal of "stable region" ensures robust semantics concurrently with high computational
efficiency. Extensive experiments demonstrate that the proposed SegGBC achieves promising
performance for segmentation. The proposed segmentation GB representation is a plug-and-play
front-end, significantly boosting the performance of CSMs by >+3.25% SA and >+3.92% mIoU on standard
image and COCO benchmarks. Code is available at supplementary material.

