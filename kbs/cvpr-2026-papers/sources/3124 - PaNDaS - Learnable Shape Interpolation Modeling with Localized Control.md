---
doc_type: source
venue: CVPR 2026
paper_index: 3124
---

# 3124. PaNDaS: Learnable Shape Interpolation Modeling with Localized Control

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Besnier_PaNDaS_Learnable_Shape_Interpolation_Modeling_with_Localized_Control_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Besnier_PaNDaS_Learnable_Shape_Interpolation_Modeling_with_Localized_Control_CVPR_2026_paper.pdf
- Authors: Besnier, Thomas, Pierson, Emery, Arguillere, Sylvain, Ovsjanikov, Maks, Daoudi, Mohamed
- Local PDF: not downloaded

## Linked summary

- [[summaries/3124 - PaNDaS - Learnable Shape Interpolation Modeling with Localized Control]]

## Concepts

- [[concepts/human-object-interaction|Human-Object Interaction]]
- [[concepts/partial-shape-matching|Partial Shape Matching]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

We present PaNDaS, a novel deep learning framework for Partial Non-Rigid Deformations and
interpolations of Surfaces (PaNDaS). PaNDaS learns a per-face feature field on the source mesh and
fuses it with a global encoding of the target. A deformation generator predicts a Jacobian field and
recovers a smooth displacement, enabling precise regional control, pose mixing, and transferable
local edits. Unlike previous approaches, our method can restrict the deformations to specific parts
of the shape in a versatile way. Across various human body part datasets, PaNDaS achieves
state-of-the-art interpolation accuracy and stronger locality than methods based on global shape
codes or handles, while remaining robust to remeshing. We demonstrate several localized shape
manipulation tasks and show that our method can generate new shapes by combining different input
deformations.

