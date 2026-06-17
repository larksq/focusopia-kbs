---
doc_type: source
venue: CVPR 2026
paper_index: 592
---

# 0592. PhysSkin: Real-Time and Generalizable Physics-Based Animation via Self-Supervised Neural Skinning

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lei_PhysSkin_Real-Time_and_Generalizable_Physics-Based_Animation_via_Self-Supervised_Neural_Skinning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lei_PhysSkin_Real-Time_and_Generalizable_Physics-Based_Animation_via_Self-Supervised_Neural_Skinning_CVPR_2026_paper.pdf
- Authors: Lei, Yuanhang, Cheng, Tao, Li, Xingxuan, Zhao, Boming, Huang, Siyuan, Hu, Ruizhen, Chen, Peter Yichen, Bao, Hujun, Cui, Zhaopeng
- Local PDF: not downloaded

## Linked summary

- [[summaries/0592 - PhysSkin - Real-Time and Generalizable Physics-Based Animation via Self-Supervised Neural Skinning]]

## Concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Abstract

Achieving real-time physics-based animation that generalizes across diverse 3D shapes and
discretizations remains a fundamental challenge. We introduce PhysSkin, a physics-informed framework
that addresses this challenge. In the spirit of Linear Blend Skinning, we learn continuous skinning
fields as basis functions lifting motion subspace coordinates to full-space deformation, with
subspace defined by handle transformations. To generate mesh-free, discretization-agnostic, and
physically consistent skinning fields that generalize well across diverse 3D shapes, PhysSkin
employs a new neural skinning fields autoencoder which consists of a transformer-based encoder and a
cross-attention decoder.Furthermore, we also develop a novel physics-informed self-supervised
learning strategy that incorporates on-the-fly skinning-field normalization and conflict-aware
gradient correction, enabling effective balancing of energy minimization, spatial smoothness, and
orthogonality constraints.PhysSkin shows outstanding performance on generalizable neural skinning
and enables real-time physics-based animation.

