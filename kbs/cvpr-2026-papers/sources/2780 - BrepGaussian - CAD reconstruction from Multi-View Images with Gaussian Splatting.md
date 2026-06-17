---
doc_type: source
venue: CVPR 2026
paper_index: 2780
---

# 2780. BrepGaussian: CAD reconstruction from Multi-View Images with Gaussian Splatting

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yu_BrepGaussian_CAD_reconstruction_from_Multi-View_Images_with_Gaussian_Splatting_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yu_BrepGaussian_CAD_reconstruction_from_Multi-View_Images_with_Gaussian_Splatting_CVPR_2026_paper.pdf
- Authors: Yu, Jiaxing, Ren, Dongyang, Xu, Hangyu, Yang, Zhouyuxiao, Li, Yuanqi, Guo, Jie, Zhou, Zhengkang, Guo, Yanwen
- Local PDF: not downloaded

## Linked summary

- [[summaries/2780 - BrepGaussian - CAD reconstruction from Multi-View Images with Gaussian Splatting]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/multi-view-clustering|Multi-View Clustering]]
- [[concepts/multi-view-reconstruction|Multi-View Reconstruction]]

## Abstract

The boundary representation (B-Rep) models a 3D solid as its explicit boundaries: trimmed corners,
edges, and faces. Recovering B-Rep representation from unstructured data is a challenging and
valuable task of computer vision and graphics. Recent advances in deep learning have greatly
improved the recovery of 3D shape geometry, but still depend on dense and clean point clouds and
struggle to generalize to novel shapes. We propose B-Rep Gaussian Splatting (BrepGaussian), a novel
framework that learns 3D parametric representations from 2D images. We employ a Gaussian Splatting
renderer with learnable features, followed by a specific fitting strategy. To disentangle geometry
reconstruction and feature learning, we introduce a two-stage learning framework that first captures
geometry and edges and then refines patch features to achieve clean geometry and coherent instance
representations. Extensive experiments demonstrate the superior performance of our approach to
state-of-the-art methods.

