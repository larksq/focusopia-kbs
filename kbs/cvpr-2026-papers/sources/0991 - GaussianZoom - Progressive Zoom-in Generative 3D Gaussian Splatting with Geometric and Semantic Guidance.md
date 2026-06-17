---
doc_type: source
venue: CVPR 2026
paper_index: 991
---

# 0991. GaussianZoom: Progressive Zoom-in Generative 3D Gaussian Splatting with Geometric and Semantic Guidance

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Shi_GaussianZoom_Progressive_Zoom-in_Generative_3D_Gaussian_Splatting_with_Geometric_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Shi_GaussianZoom_Progressive_Zoom-in_Generative_3D_Gaussian_Splatting_with_Geometric_and_CVPR_2026_paper.pdf
- Authors: Shi, Jiale, Hu, Jiarui, Yang, Zesong, Luan, Kaixuan, Bao, Hujun, Cui, Zhaopeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0991 - GaussianZoom - Progressive Zoom-in Generative 3D Gaussian Splatting with Geometric and Semantic Guidance]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/image-super-resolution|Image Super-Resolution]]

## Abstract

We introduce GaussianZoom, a generative zoom-in 3D reconstruction system with an iterative
progressive framework that combines geometry-consistent scene modeling and multi-scale semantic
reasoning to enable high-fidelity extreme zoom-in rendering from low-resolution inputs. To achieve
this, we develop a novel multi-view consistent super-resolution module with depth-based feature
warping and VLM-driven detail synthesis, ensuring accurate multi-view correspondence while enriching
fine-scale appearance beyond the observed resolution. To support zooming across large magnification
ranges, we further introduce a new expandable continuous Level-of-Detail hierarchy that dynamically
modulates Gaussian visibility for smooth, alias-free cross-scale rendering. Experiments on
Mip-NeRF360 and Tanks&Temples demonstrate that GaussianZoom achieves superior perceptual quality,
multi-view consistency, and robustness under extreme magnification, establishing a strong baseline
for generative zoom-in 3D scene reconstruction.

