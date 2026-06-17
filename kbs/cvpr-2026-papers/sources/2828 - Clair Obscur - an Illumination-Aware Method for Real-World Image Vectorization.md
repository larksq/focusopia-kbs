---
doc_type: source
venue: CVPR 2026
paper_index: 2828
---

# 2828. Clair Obscur: an Illumination-Aware Method for Real-World Image Vectorization

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lin_Clair_Obscur_an_Illumination-Aware_Method_for_Real-World_Image_Vectorization_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lin_Clair_Obscur_an_Illumination-Aware_Method_for_Real-World_Image_Vectorization_CVPR_2026_paper.pdf
- Authors: Lin, Xingyue, Peng, Shuai, Xie, Xiangyu, Zhu, Jianhua, Zhou, Yuxuan, Gao, Liangcai
- Local PDF: not downloaded

## Linked summary

- [[summaries/2828 - Clair Obscur - an Illumination-Aware Method for Real-World Image Vectorization]]

## Concepts

- [[concepts/image-vectorization|Image Vectorization]]
- [[concepts/inverse-rendering|Inverse Rendering]]

## Abstract

Image vectorization aims to convert raster images into editable, scalable vector representations
while preserving visual fidelity. Existing vectorization methods struggle to represent complex
real-world images, often producing fragmented shapes at the cost of semantic conciseness. In this
paper, we propose COVec, an illumination-aware vectorization framework inspired by the Clair-Obscur
principle of light-shade contrast. COVec is the first to introduce intrinsic image decomposition in
the vector domain, separating an image into albedo, shade, and light layers in a unified vector
representation. A semantic-guided initialization and two-stage optimization refine these layers with
differentiable rendering. Experiments on various datasets demonstrate that COVec achieves higher
visual fidelity and significantly improved editability compared to existing methods.

