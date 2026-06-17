---
doc_type: short
full_text: sources/0095 - DexKnot - Generalizable Visuomotor Policy Learning for Dexterous Bag-Knotting Manipulation.md
---

# 0095. DexKnot: Generalizable Visuomotor Policy Learning for Dexterous Bag-Knotting Manipulation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DexKnot: Generalizable Visuomotor Policy Learning for Dexterous Bag-Knotting Manipulation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.07136v1
- PDF: https://arxiv.org/pdf/2603.07136v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/agnostic-manipulation|Agnostic Manipulation]]
- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/dexterous-manipulation|Dexterous Manipulation]]
- [[concepts/diffusion-policy|Diffusion Policy]]

## Source note

- [[sources/0095 - DexKnot - Generalizable Visuomotor Policy Learning for Dexterous Bag-Knotting Manipulation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Jiayuan Zhang, Ruihai Wu, Haojun Chen, Yuran Wang, Yifan Zhong, Ceyao Zhang, Yaodong Yang, Yuanpei Chen

