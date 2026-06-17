---
doc_type: source
venue: CVPR 2026
paper_index: 481
---

# 0481. WonderZoom: Multi-Scale 3D World Generation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Cao_WonderZoom_Multi-Scale_3D_World_Generation_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Cao_WonderZoom_Multi-Scale_3D_World_Generation_CVPR_2026_paper.pdf
- Authors: Cao, Jin, Yu, Hong-Xing, Wu, Jiajun
- Local PDF: not downloaded

## Linked summary

- [[summaries/0481 - WonderZoom - Multi-Scale 3D World Generation]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/3d-generation|3D Generation]]
- [[concepts/video-generation|Video Generation]]

## Abstract

We present WonderZoom, a novel approach to generating 3D scenes with contents across multiple
spatial scales from a single image. Existing 3D world generation models remain limited to
single-scale synthesis and cannot produce coherent scene contents at varying granularities. The
fundamental challenge is the lack of a scale-aware 3D representation capable of generating and
rendering content with largely different spatial sizes. WonderZoom addresses this through two key
innovations: (1) scale-adaptive Gaussian surfels for generating and real-time rendering of
multi-scale 3D scenes, and (2) a progressive detail synthesizer that iteratively generates
finer-scale 3D contents. Our approach enables users to "zoom into" a 3D region and auto-regressively
synthesize previously non-existent fine details from landscapes to microscopic features. Experiments
demonstrate that WonderZoom significantly outperforms state-of-the-art video and 3D models in both
quality and alignment, enabling multi-scale 3D world creation from a single image. We show video
results and an interactive viewer of generated multi-scale 3D worlds on the website of the
supplementary materials.

