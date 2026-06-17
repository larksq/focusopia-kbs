---
doc_type: short
full_text: sources/1967 - In Pursuit of Pixel Supervision for Visual Pre-training.md
---

# 1967. In Pursuit of Pixel Supervision for Visual Pre-training

**Source type:** CVPR 2026 accepted paper
**Paper title:** In Pursuit of Pixel Supervision for Visual Pre-training
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_In_Pursuit_of_Pixel_Supervision_for_Visual_Pre-training_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_In_Pursuit_of_Pixel_Supervision_for_Visual_Pre-training_CVPR_2026_paper.pdf

## Abstract-backed summary

Data matters. In computer vision, data (or pixels) are the primary source of information containing
signals that span from low-level attributes to high-level concepts. At scale, the success of modern
vision systems has been closely tied to how data is curated for semantic understanding (e.g.,
ImageNet). Recent trends in spatial intelligence and physical world understanding further highlight
the importance of real-world signals that preserve spatial structure, beyond purely semantic
signals. This motivates a shift toward curating data that better captures spatially grounded
information across diverse environments. In this work, we demonstrate that training on 2B
web-crawled images with a self-curation strategy on masked autoencoder (MAE) can learn strong
representations for dense prediction tasks, while remaining simple, stable, and efficient. Our
model, codenamed "Pixio", is an enhanced masked autoencoder (MAE) with more challenging pre-training
tasks and more capable architectures. Pixio yields dense representations achieving promising results
across a wide range of dense prediction tasks in the wild, including monocular depth estimation
(e.g., Depth Anything), feed-forward 3D reconstruction (i.e., MapAnything), and visual segmentation
(e.g., SAM). Our results suggest that data curation can significantly contribute to dense
representation learning.

## Key concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/depth-estimation|Depth Estimation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]
- [[concepts/spatial-intelligence|Spatial Intelligence]]

## Source note

- [[sources/1967 - In Pursuit of Pixel Supervision for Visual Pre-training]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Yang, Lihe, Li, Shang-Wen, Li, Yang, Lei, Xinjie, Wang, Dong, Mohamed, Abdelrahman, Xie, Saining, Zhao, Hengshuang, He, Kaiming, Xu, Hu

