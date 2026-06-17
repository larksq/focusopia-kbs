---
doc_type: source
venue: CVPR 2026
paper_index: 339
---

# 0339. Uni-Encoder Meets Multi-Encoders: Representation Before Fusion for Brain Tumor Segmentation with Missing Modalities

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Song_Uni-Encoder_Meets_Multi-Encoders_Representation_Before_Fusion_for_Brain_Tumor_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Song_Uni-Encoder_Meets_Multi-Encoders_Representation_Before_Fusion_for_Brain_Tumor_Segmentation_CVPR_2026_paper.pdf
- Authors: Song, Peibo, Xue, Xiaotian, Zhang, Jinshuo, Wang, Zihao, Liu, Jinhua, Fu, Shujun, Bao, Fangxun, Yeo, Si Yong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0339 - Uni-Encoder Meets Multi-Encoders - Representation Before Fusion for Brain Tumor Segmentation with Missing Modalities]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/medical-image-segmentation|Medical Image Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Multimodal MRI offers complementary information for brain tumor segmentation, but clinical scans
often lack one or more modalities, which degrades segmentation performance. In this paper, we
propose UniME (Uni-Encoder Meets Multi-Encoders), a two-stage heterogeneous method for brain tumor
segmentation with missing modalities that reconciles the trade-offs among fine-grained structure
capture, cross-modal complementarity modeling, and exploitation of available modalities. The idea is
to decouple representation learning from segmentation via a two-stage heterogeneous architecture.
Stage 1 pretrains a single ViT Uni-Encoder with masked image modeling to establish a unified
representation robust to missing modalities. Stage 2 adds modality-specific CNN Multi-Encoders to
extract high-resolution, multi-scale, fine-grained features. We fuse these features with the global
representation to produce precise segmentations. Experiments on BraTS 2023 and BraTS 2024 show that
UniME outperforms previous methods under incomplete multi-modal scenarios. The code is available at
https://github.com/Hooorace-S/UniME

