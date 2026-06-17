---
doc_type: source
venue: CVPR 2026
paper_index: 3588
---

# 3588. The Midas Touch for Metric Depth

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ma_The_Midas_Touch_for_Metric_Depth_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ma_The_Midas_Touch_for_Metric_Depth_CVPR_2026_paper.pdf
- Authors: Ma, Yu, Guo, Zizhan, Xiong, Zuyi, Zhang, Haoran, Feng, Yi, Zhao, Hongbo, Wang, Hanli, Fan, Rui
- Local PDF: not downloaded

## Linked summary

- [[summaries/3588 - The Midas Touch for Metric Depth]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

Recent advances have markedly improved the cross-scene generalization of relative depth estimation,
yet its practical applicability remains limited by the absence of metric scale, local
inconsistencies, and low computational efficiency. To address these issues, we present Midas Touch
for Depth (MTD), a mathematically interpretable approach that converts relative depth into metric
depth using only extremely sparse 3D data. To eliminate local scale inconsistencies, it applies a
segment-wise recovery strategy via sparse graph optimization, followed by a pixel-wise refinement
strategy using a discontinuity-aware geodesic cost. MTD exhibits strong generalization and achieves
substantial accuracy improvements over previous depth completion and depth estimation methods.
Moreover, its lightweight, plug-and-play design facilitates deployment and integration on diverse
downstream 3D tasks.

