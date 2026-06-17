---
doc_type: source
venue: CVPR 2026
paper_index: 940
---

# 0940. D2Dewarp: Dual Dimensions Geometric Representation Learning Based Document Image Dewarping

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Li_D2Dewarp_Dual_Dimensions_Geometric_Representation_Learning_Based_Document_Image_Dewarping_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Li_D2Dewarp_Dual_Dimensions_Geometric_Representation_Learning_Based_Document_Image_Dewarping_CVPR_2026_paper.pdf
- Authors: Li, Heng, Wu, Xiangping, Chen, Qingcai
- Local PDF: not downloaded

## Linked summary

- [[summaries/0940 - D2Dewarp - Dual Dimensions Geometric Representation Learning Based Document Image Dewarping]]

## Concepts

- [[concepts/point-cloud-understanding|Point Cloud Understanding]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]

## Abstract

Document image dewarping remains a challenging task in the deep learning era. While existing methods
have improved by leveraging text line awareness, they typically focus only on a single horizontal
dimension. In this paper, we propose a fine-grained deformation perception model that focuses on
Dual Dimensions of document horizontal-vertical-lines to improve document Dewarping called D2Dewarp.
It can perceive distortion trends in different directions across document details. To combine the
horizontal and vertical granularity features, an effective fusion module based on X and Y coordinate
is designed to facilitate interaction and constraint between the two dimensions for feature
complementarity. Due to the lack of annotated line features in current public dewarping datasets, we
also propose an automatic fine-grained annotation method using public document texture images and
automatic rendering engine to build a new large-scale distortion training dataset named DocDewarpHV.
The code and dataset will be publicly released. On three public Chinese and English benchmarks, both
quantitative and qualitative results show that our method achieves better rectification results
compared with the state-of-the-art methods. The code and dataset are available at
https://github.com/xiaomore/D2Dewarp.

