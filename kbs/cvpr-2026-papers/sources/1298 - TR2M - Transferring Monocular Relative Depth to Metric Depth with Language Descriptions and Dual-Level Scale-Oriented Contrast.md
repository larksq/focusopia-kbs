---
doc_type: source
venue: CVPR 2026
paper_index: 1298
---

# 1298. TR2M: Transferring Monocular Relative Depth to Metric Depth with Language Descriptions and Dual-Level Scale-Oriented Contrast

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cui_TR2M_Transferring_Monocular_Relative_Depth_to_Metric_Depth_with_Language_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cui_TR2M_Transferring_Monocular_Relative_Depth_to_Metric_Depth_with_Language_CVPR_2026_paper.pdf
- Authors: Cui, Beilei, Huang, Yiming, Bai, Long, Ren, Hongliang
- Local PDF: not downloaded

## Linked summary

- [[summaries/1298 - TR2M - Transferring Monocular Relative Depth to Metric Depth with Language Descriptions and Dual-Level Scale-Oriented Contrast]]

## Concepts

- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/metric-depth-estimation|Metric Depth Estimation]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

This work presents a generalizable framework to transfer relative depth to metric depth. Current
monocular depth estimation methods are mainly divided into metric depth estimation (MMDE) and
relative depth estimation (MRDE). MMDEs estimate depth in metric scale but are often limited to a
specific domain. MRDEs generalize well across different domains, but with uncertain scales that
hinder downstream applications. To this end, we aim to build up a framework to solve scale
uncertainty and transfer relative depth to metric depth. Previous methods used language as input and
estimated two factors for conducting rescaling. Our approach, TR2M, utilizes both text descriptions
and images as inputs and estimates two rescale maps to transfer relative depth to metric depth at
the pixel level. Features from two modalities are fused with a cross-modality attention module to
better capture scale information. A strategy is designed to construct and filter confident pseudo
metric depth for more comprehensive supervision. We also develop dual-level scale-oriented
contrastive learning to utilize depth distribution as guidance to enforce the model learning about
intrinsic cues consistent with the scale distribution. TR2M only exploits a small number of
trainable parameters to train on datasets in various domains and experiments not only demonstrate
TR2M's great performance in seen datasets but also reveal superior zero-shot capabilities on five
unseen datasets. We show the huge potential in pixel-wise transferring relative depth to metric
depth with language assistance instead of large-size metric depth models with large amounts of
training data. Code is available at: https://github.com/BeileiCui/TR2M.

