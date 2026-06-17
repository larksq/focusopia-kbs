---
doc_type: source
venue: CVPR 2026
paper_index: 1305
---

# 1305. ReManNet: A Riemannian Manifold Network for Monocular 3D Lane Detection

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Hong_ReManNet_A_Riemannian_Manifold_Network_for_Monocular_3D_Lane_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Hong_ReManNet_A_Riemannian_Manifold_Network_for_Monocular_3D_Lane_Detection_CVPR_2026_paper.pdf
- Authors: Hong, Chengzhi, Li, Bijun
- Local PDF: not downloaded

## Linked summary

- [[summaries/1305 - ReManNet - A Riemannian Manifold Network for Monocular 3D Lane Detection]]

## Concepts

- [[concepts/3d-object-detection|3D Object Detection]]
- [[concepts/3d-spatial-reasoning|3D Spatial Reasoning]]
- [[concepts/3d-visual-grounding|3D Visual Grounding]]
- [[concepts/monocular-3d-object-detection|Monocular 3D Object Detection]]

## Abstract

Monocular 3D lane detection remains challenging due to depth ambiguity and weak geometric
constraints. Mainstream methods rely on depth guidance, BEV projection, and anchor- or curve-based
heads with simplified physical assumptions, remapping high-dimensional image features while only
weakly encoding road geometry. Lacking an invariant geometric-topological coupling between lanes and
the underlying road surface, 2D-to-3D lifting is ill-posed and brittle, often degenerating into
concavities, bulges, and twists. To address this, we propose the Road-Manifold Assumption: the road
is a smooth 2D manifold in R3, lanes are embedded 1D submanifolds, and sampled lane points are dense
observations, thereby coupling metric and topology across surfaces, curves, and point sets. Building
on this, we propose ReManNet, which first produces initial lane predictions with an image backbone
and detection heads, then encodes geometry as Riemannian Gaussian descriptors on the symmetric
positive-definite (SPD) manifold, and fuses these descriptors with visual features through a
lightweight gate to maintain coherent 3D reasoning. We also propose the 3D Tunnel Lane IoU
(3D-TLIoU) loss, a joint point-curve objective that computes slice-wise overlap of tubular
neighborhoods along each lane to improve shape-level alignment. Extensive experiments on standard
benchmarks demonstrate that ReManNet achieves state-of-the-art (SOTA) or competitive results. On
OpenLane, it improves F1 by +8.2% over the baseline and by +1.8% over the previous best, with
scenario-level gains of up to +6.6%. The code will be publicly available at
https://github.com/changehome717/ReManNet.

