---
doc_type: source
venue: CVPR 2026
paper_index: 412
---

# 0412. Rewis3d: Reconstruction Improves Weakly-Supervised Semantic Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Ernst_Rewis3d_Reconstruction_Improves_Weakly-Supervised_Semantic_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Ernst_Rewis3d_Reconstruction_Improves_Weakly-Supervised_Semantic_Segmentation_CVPR_2026_paper.pdf
- Authors: Ernst, Jonas, Boettcher, Wolfgang, Hoyer, Lukas, Lenssen, Jan Eric, Schiele, Bernt
- Local PDF: not downloaded

## Linked summary

- [[summaries/0412 - Rewis3d - Reconstruction Improves Weakly-Supervised Semantic Segmentation]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/semantic-segmentation|Semantic Segmentation]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

We present Rewis3d, a framework that leverages recent advances in feed-forward 3D reconstruction to
significantly improve weakly supervised semantic segmentation on 2D images. Obtaining dense,
pixel-level annotations remains a costly bottleneck for training segmentation models. Alleviating
this issue, sparse annotations offer an efficient weakly-supervised alternative. However, they still
incur a performance gap. To address this, we introduce a novel approach that leverages 3D scene
reconstruction as an auxiliary supervisory signal. Our key insight is that 3D geometric structure
recovered from 2D videos provides strong cues that can propagate sparse annotations across entire
scenes. Specifically, a dual student-teacher architecture enforces semantic consistency between 2D
images and reconstructed 3D point clouds, using state-of-the-art feed-forward reconstruction to
generate reliable geometric supervision. Extensive experiments demonstrate that Rewis3d achieves
state-of-the-art performance in sparse supervision, outperforming existing approaches by 2-7%
without requiring additional labels or inference overhead. Project page:
https://rewis3d-mpi.github.io/Rewis3d/

