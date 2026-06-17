---
doc_type: short
full_text: sources/3529 - TokenHand - Discrete Token Representation for Efficient Hand Mesh Reconstruction.md
---

# 3529. TokenHand: Discrete Token Representation for Efficient Hand Mesh Reconstruction

**Source type:** CVPR 2026 accepted paper
**Paper title:** TokenHand: Discrete Token Representation for Efficient Hand Mesh Reconstruction
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/He_TokenHand_Discrete_Token_Representation_for_Efficient_Hand_Mesh_Reconstruction_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/He_TokenHand_Discrete_Token_Representation_for_Efficient_Hand_Mesh_Reconstruction_CVPR_2026_paper.pdf

## Abstract-backed summary

Hand mesh reconstruction has attracted growing attention in recent years.Despite significant
progress, existing methods often struggle to balance reconstruction quality and inference
efficiency.In this work, we propose TokenHand, a novel framework for single-view 3D hand mesh
reconstruction that achieves both high accuracy and real-time inference.Our method represents a 3D
hand model using M discrete tokens, each describing a specific sub-structure of the hand.This
compositional representation enables efficient modeling with minimal reconstruction
error.Furthermore, we reformulate hand mesh reconstruction as a classification problem rather than a
regression task.Specifically, a classifier predicts the categories of the M tokens from an input
image, and a pre-trained decoder network subsequently reconstructs the 3D hand mesh from the
predicted tokens without any post-processing.Extensive experiments demonstrate that TokenHand
achieves comparable or superior performance to existing methods across standard benchmarks, while
maintaining high efficiency in practical scenarios.

## Key concepts

- [[concepts/3d-hand-modeling|3D Hand Modeling]]
- [[concepts/3d-human-reconstruction|3D Human Reconstruction]]
- [[concepts/dynamic-scene-reconstruction|Dynamic Scene Reconstruction]]
- [[concepts/structure-from-motion|Structure from Motion]]

## Source note

- [[sources/3529 - TokenHand - Discrete Token Representation for Efficient Hand Mesh Reconstruction]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: He, Xinguo, Shen, Yixin, Chaudhari, Rahul

