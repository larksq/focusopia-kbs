---
doc_type: short
full_text: sources/0592 - PhysSkin - Real-Time and Generalizable Physics-Based Animation via Self-Supervised Neural Skinning.md
---

# 0592. PhysSkin: Real-Time and Generalizable Physics-Based Animation via Self-Supervised Neural Skinning

**Source type:** CVPR 2026 accepted paper
**Paper title:** PhysSkin: Real-Time and Generalizable Physics-Based Animation via Self-Supervised Neural Skinning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lei_PhysSkin_Real-Time_and_Generalizable_Physics-Based_Animation_via_Self-Supervised_Neural_Skinning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lei_PhysSkin_Real-Time_and_Generalizable_Physics-Based_Animation_via_Self-Supervised_Neural_Skinning_CVPR_2026_paper.pdf

## Abstract-backed summary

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

## Key concepts

- [[concepts/human-motion-generation|Human Motion Generation]]
- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/self-supervised-learning|Self-Supervised Learning]]
- [[concepts/self-supervised-video-learning|Self-Supervised Video Learning]]

## Source note

- [[sources/0592 - PhysSkin - Real-Time and Generalizable Physics-Based Animation via Self-Supervised Neural Skinning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Lei, Yuanhang, Cheng, Tao, Li, Xingxuan, Zhao, Boming, Huang, Siyuan, Hu, Ruizhen, Chen, Peter Yichen, Bao, Hujun, Cui, Zhaopeng

