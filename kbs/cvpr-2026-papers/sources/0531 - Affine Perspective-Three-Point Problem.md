---
doc_type: source
venue: CVPR 2026
paper_index: 531
---

# 0531. Affine Perspective-Three-Point Problem

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Nakano_Affine_Perspective-Three-Point_Problem_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Nakano_Affine_Perspective-Three-Point_Problem_CVPR_2026_paper.pdf
- Authors: Nakano, Gaku
- Local PDF: not downloaded

## Linked summary

- [[summaries/0531 - Affine Perspective-Three-Point Problem]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/dataset-distillation|Dataset Distillation]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

This paper addresses the Perspective-Three-Point (P3P) problem under affine camera models. We derive
direct closed-form solvers for weak perspective and para perspective, which are representative
affine camera models. The affine P3P solution reduces to a bi-quadratic equation. Unlike exact P3P
solvers that require a cubic or quartic equation, it allows for the simple and stable calculation of
real solutions using the quadratic formula. Since affine approximations are valid only when scene
depth variation is small, we further propose an iterative correction that upgrades the affine
solution to the exact P3P solution. Through extensive comparisons using synthetic data and public
datasets, we demonstrate that affine P3P solvers with two upgrade iterations achieve performance
substantially comparable to that of the state-of-the-art P3P solver.

