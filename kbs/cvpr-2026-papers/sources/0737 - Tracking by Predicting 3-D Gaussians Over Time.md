---
doc_type: source
venue: CVPR 2026
paper_index: 737
---

# 0737. Tracking by Predicting 3-D Gaussians Over Time

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Baranwal_Tracking_by_Predicting_3-D_Gaussians_Over_Time_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Baranwal_Tracking_by_Predicting_3-D_Gaussians_Over_Time_CVPR_2026_paper.pdf
- Authors: Baranwal, Tanish, Singh, Himanshu Gaurav, Rajasegaran, Jathushan, Malik, Jitendra
- Local PDF: not downloaded

## Linked summary

- [[summaries/0737 - Tracking by Predicting 3-D Gaussians Over Time]]

## Concepts

- [[concepts/3d-gaussian-splatting|3D Gaussian Splatting]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/gaussian-splatting|Gaussian Splatting]]
- [[concepts/single-object-tracking|Single Object Tracking]]

## Abstract

We propose Video Gaussian Masked Autoencoders (Video-GMAE), a self-supervised approach for
representation learning that encodes a sequence of images into a set of Gaussian splats moving over
time. Representing a video as a set of Gaussians enforces a reasonable inductive bias: that 2-D
videos are often consistent projections of a dynamic 3-D scene. We find that tracking emerges when
pre-training a network with this architecture. Mapping the trajectory of the learnt Gaussians onto
the image plane gives zero-shot tracking performance comparable to state-of-the-art. With
small-scale finetuning, our models achieve 34.6% improvement on Kinetics, and 13.1% on Kubric
datasets, surpassing existing self-supervised video approaches.

