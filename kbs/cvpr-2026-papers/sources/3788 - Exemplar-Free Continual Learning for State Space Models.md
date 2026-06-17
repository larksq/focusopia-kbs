---
doc_type: source
venue: CVPR 2026
paper_index: 3788
---

# 3788. Exemplar-Free Continual Learning for State Space Models

## Provenance

- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Exemplar-Free_Continual_Learning_for_State_Space_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Lee_Exemplar-Free_Continual_Learning_for_State_Space_Models_CVPR_2026_paper.pdf
- Authors: Lee, Isaac Ning, Mahmoodi, Leila, Le, Trung, Harandi, Mehrtash
- Local PDF: not downloaded

## Linked summary

- [[summaries/3788 - Exemplar-Free Continual Learning for State Space Models]]

## Concepts

- [[concepts/continual-learning|Continual Learning]]

## Abstract

State-Space Models (SSMs) excel at capturing long-range dependencies with structured recurrence,
making them well-suited for sequence modeling. However, their evolving internal states pose unique
challenges in Continual Learning (CL). Without access to the full distribution of previous tasks,
updates to the state-space dynamics become unconstrained, leading to catastrophic forgetting. To
address this, we propose Inf-SSM, a geometry-aware regularization framework for CL in SSMs. It
constrains state evolution via the infinite-dimensional Grassmannian of SSM observability subspaces,
without requiring any exemplars from past tasks. Unlike classical CL methods that restrict weight
updates, Inf-SSM directly regularizes the infinite-horizon state evolution encoded by the extended
observability subspace of the SSM. We show that enforcing this regularization requires solving a
matrix equation known as the Sylvester equation, which typically incurs \mathcal O (n^3) complexity.
Thus, we develop a \mathcal O (n^2) solution by exploiting the structure and properties of SSMs.
This leads to an efficient regularization mechanism that can be seamlessly integrated into existing
CL methods. Comprehensive experiments on challenging benchmarks of ImageNet-R, CIFAR-100, and
Caltech-256 demonstrate a significant reduction in forgetting while improving accuracy across
sequential tasks.

