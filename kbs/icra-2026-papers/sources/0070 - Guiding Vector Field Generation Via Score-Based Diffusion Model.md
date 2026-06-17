---
doc_type: source
venue: ICRA 2026
paper_index: 70
---

# 0070. Guiding Vector Field Generation Via Score-Based Diffusion Model

## Provenance

- arXiv: http://arxiv.org/abs/2604.24487v1
- PDF: https://arxiv.org/pdf/2604.24487v1
- Authors: Zirui Chen, Shiliang Guo, Shiyu Zhao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0070 - Guiding Vector Field Generation Via Score-Based Diffusion Model]]

## Concepts

- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/point-clouds|Point Clouds]]

## Abstract

Guiding Vector Fields (GVFs) are a powerful tool for robotic path following. However, classical
methods assume smooth, ordered curves and fail when paths are unordered, multi-branch, or generated
by probabilistic models. We propose a unified framework, termed the Score-Induced Guiding Vector
Field (SGVF), which leverages score-based generative modeling to construct vector fields directly
from data distributions. SGVF learns tangent fields from point clouds with unit-norm, orthogonality,
and directional-consistency losses, ensuring geometric fidelity and control feasibility. This
approach removes the reliance on ad-hoc path segmentation and enables guidance along complex
topologies such as branching and pseudo-manifolds. The study establishes a correspondence between
score vanishing in diffusion models and GVF singularities and highlights representational capacity
near sharp path curvatures. Experiments on robotic navigation in planar environments demonstrate
that SGVF achieves reliable path following in scenarios where classical GVFs fail, underscoring its
potential as a bridge between generative modeling and geometric control. Code and experiment video
are available at https://github.com/czr-
gif/Guiding-Vector-Field-Generation-via-Score-based-Diffusion-Model.

