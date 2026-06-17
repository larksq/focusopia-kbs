---
doc_type: source
venue: CVPR 2026
paper_index: 1910
---

# 1910. Differentiable Laplacian Matrix Guided Superpixel Segmentation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Juybari_Differentiable_Laplacian_Matrix_Guided_Superpixel_Segmentation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Juybari_Differentiable_Laplacian_Matrix_Guided_Superpixel_Segmentation_CVPR_2026_paper.pdf
- Authors: Juybari, Jeremy, Hamilton, Josh, Das, Shuvra, Chen, Chaofan, Khalil, Andre, Zhu, Yifeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/1910 - Differentiable Laplacian Matrix Guided Superpixel Segmentation]]

## Concepts

- [[concepts/audio-visual-understanding|Audio-Visual Understanding]]
- [[concepts/video-object-segmentation|Video Object Segmentation]]

## Abstract

Superpixels partition an image into perceptually coherent regions, reducing the cost of downstream
vision tasks. Modern deep learning methods excel at superpixel generation but often yield irregular
boundaries and isolated pixels, necessitating non-differentiable post-processing to enforce
connectivity. This undermines the end-to-end learning capabilities. We propose a simple, fully
differentiable graph-Laplacian loss that encourages spatial regularity and connectivity during
training. The loss is model-agnostic and can be seamlessly integrated into the training of existing
architectures to improve the quality of superpixels. In addition, we introduce two novel metrics,
the average stray pixel count and excess component count, to measure the quality of superpixels. We
demonstrate both qualitative and quantitative improvements over state-of-the-art methods with and
without enforced connectivity. Our approach represents a significant step toward eliminating
non-differentiable post-processing. Project code:
https://github.com/jeremyJJB/Differentiable-Laplacian-Matrix-Guided-Superpixel-Segmentation.

