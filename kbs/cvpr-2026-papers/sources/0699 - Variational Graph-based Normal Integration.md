---
doc_type: source
venue: CVPR 2026
paper_index: 699
---

# 0699. Variational Graph-based Normal Integration

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Variational_Graph-based_Normal_Integration_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Variational_Graph-based_Normal_Integration_CVPR_2026_paper.pdf
- Authors: Chen, Lixiong, Yu, Bohan, Prisacariu, Victor Adrian, Sato, Imari
- Local PDF: not downloaded

## Linked summary

- [[summaries/0699 - Variational Graph-based Normal Integration]]

## Concepts

- [[concepts/3d-foundation-models|3D Foundation Models]]
- [[concepts/3d-reconstruction|3D Reconstruction]]
- [[concepts/monocular-depth-estimation|Monocular Depth Estimation]]

## Abstract

We present a general optimization-based framework for depth-preserving normal integration. Unlike
existing methods that operate on surface orientations defined over regular grids, our approach
introduces a unified graph-based formulation capable of integrating semi-differentiable surfaces on
unstructured domains. Given a set of points uniformly sampled from a surface, we construct a
directed, weighted graph that jointly parameterizes the surface geometry and pairwise point
correlations. Surface depth is recovered by minimizing projected point-to-plane distances across the
graph, and we attain this objective through variational inference. In our formulation, estimated
surface normals serve as latent variables that encode local geometry via the posterior probabilities
of a two-component Gaussian mixture, allowing depth discontinuities to be explicitly inferred from
sampled triplet configurations. The unknowns are estimated in an alternating fashion, and we provide
a geometric interpretation of this inference process by relating it to shape deformation.
Experimental results show that the proposed method not only delivers superior performance on
regularly gridded data, but also generalizes effectively to scattered points, which existing
approaches do not directly support.

