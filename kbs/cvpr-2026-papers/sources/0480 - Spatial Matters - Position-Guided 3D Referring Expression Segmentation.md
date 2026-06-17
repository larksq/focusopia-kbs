---
doc_type: source
venue: CVPR 2026
paper_index: 480
---

# 0480. Spatial Matters: Position-Guided 3D Referring Expression Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Spatial_Matters_Position-Guided_3D_Referring_Expression_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Spatial_Matters_Position-Guided_3D_Referring_Expression_Segmentation_CVPR_2026_paper.pdf
- Authors: Wang, Yabing, Tian, Zhuotao, Wang, Le, Qin, Zheng, Zhou, Sanping
- Local PDF: not downloaded

## Linked summary

- [[summaries/0480 - Spatial Matters - Position-Guided 3D Referring Expression Segmentation]]

## Concepts

- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/referring-segmentation|Referring Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

3D Referring Expression segmentation (3D-RES) is an emerging field that segments 3D objects in point
cloud scenes based on given referring expressions. Although existing methods have achieved
substantial progress, they primarily focus on semantic cues and often overlook spatial relations,
which are essential for segmenting the referred objects in complex 3D scenes, especially those
containing multiple visually similar instances. In this paper, we propose Position3D, a novel
approach that explicitly incorporates spatial relation modeling into 3D-RES. Specifically, we
introduce a spatial-aware query generation module that constructs point proxies by aggregating local
context and incorporating spatial relations, from which the most text-relevant are selected as
queries. Furthermore, we design a position-guided deformable attention in the decoder, which
progressively refines attention to concentrate on the target object under positional relationship
guidance. Extensive experiments on two benchmark datasets, i.e., ScanRefer, and Multi3DRefer,
validate the effectiveness of the proposed method Position3D.

