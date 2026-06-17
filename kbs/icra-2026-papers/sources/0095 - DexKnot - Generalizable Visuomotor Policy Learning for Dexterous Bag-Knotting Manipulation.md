---
doc_type: source
venue: ICRA 2026
paper_index: 95
---

# 0095. DexKnot: Generalizable Visuomotor Policy Learning for Dexterous Bag-Knotting Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2603.07136v1
- PDF: https://arxiv.org/pdf/2603.07136v1
- Authors: Jiayuan Zhang, Ruihai Wu, Haojun Chen, Yuran Wang, Yifan Zhong, Ceyao Zhang, Yaodong Yang, Yuanpei Chen
- Local PDF: not downloaded

## Linked summary

- [[summaries/0095 - DexKnot - Generalizable Visuomotor Policy Learning for Dexterous Bag-Knotting Manipulation]]

## Concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/diffusion-policy|Diffusion Policy]]

## Abstract

Knotting plastic bags is a common task in daily life, yet it is challenging for robots due to the
bags' infinite degrees of freedom and complex physical dynamics. Existing methods often struggle in
generalization to unseen bag instances or deformations. To address this, we present DexKnot, a
framework that combines keypoint affordance with diffusion policy to learn a generalizable
bag-knotting policy. Our approach learns a shape-agnostic representation of bags from keypoint
correspondence data collected through real-world manual deformation. For an unseen bag
configuration, the keypoints can be identified by matching the representation to a reference. These
keypoints are then provided to a diffusion transformer, which generates robot action based on a
small number of human demonstrations. DexKnot enables effective policy generalization by reducing
the dimensionality of observation space into a sparse set of keypoints. Experiments show that
DexKnot achieves reliable and consistent knotting performance across a variety of previously unseen
instances and deformations.

