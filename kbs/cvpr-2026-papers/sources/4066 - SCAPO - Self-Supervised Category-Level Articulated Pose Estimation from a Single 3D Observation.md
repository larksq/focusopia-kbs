---
doc_type: source
venue: CVPR 2026
paper_index: 4066
---

# 4066. SCAPO: Self-Supervised Category-Level Articulated Pose Estimation from a Single 3D Observation

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Zhang_SCAPO_Self-Supervised_Category-Level_Articulated_Pose_Estimation_from_a_Single_3D_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_SCAPO_Self-Supervised_Category-Level_Articulated_Pose_Estimation_from_a_Single_3D_CVPR_2026_paper.pdf
- Authors: Zhang, Can, Lee, Gim Hee
- Local PDF: not downloaded

## Linked summary

- [[summaries/4066 - SCAPO - Self-Supervised Category-Level Articulated Pose Estimation from a Single 3D Observation]]

## Concepts

- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/articulated-object-reconstruction|Articulated Object Reconstruction]]
- [[concepts/point-cloud-registration|Point Cloud Registration]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Abstract

Existing methods for category-level object articulation from a single 3D observation often rely on
dense supervision, multi-frame inputs, or CAD templates, and still struggle to disentangle geometry
from articulation or to recover explicit joint parameters. We propose SCAPO , a self-supervised
framework that estimates canonical geometry, rigid part segmentation, and joint pivots, axes, and
articulation states from a single RGB-D observation without ground-truth labels or category-specific
models. Our SCAPO first uses an SE(3)-equivariant vector-neuron autoencoder to factor out global
pose and align diverse instances into a shared canonical space. On this aligned shape, a joint-aware
blend-skinning module is then designed to model part motion. We learn this representation through
cycle reconstruction between observed and canonical shapes and cross-space alignment with a
learnable canonical template that decouples shared category geometry from instance-specific residual
shape. Experiments on synthetic and real articulated-object datasets show that our SCAPO recovers
consistent part structure and accurate articulation parameters and outperforms all self-supervised
baselines.

