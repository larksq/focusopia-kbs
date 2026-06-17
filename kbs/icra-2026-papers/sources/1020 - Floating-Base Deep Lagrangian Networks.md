---
doc_type: source
venue: ICRA 2026
paper_index: 1020
---

# 1020. Floating-Base Deep Lagrangian Networks

## Provenance

- arXiv: http://arxiv.org/abs/2510.17270v2
- PDF: https://arxiv.org/pdf/2510.17270v2
- Authors: Lucas Schulze, Juliano Decico Negri, Victor Barasuol, Vivian Suzano Medeiros, Marcelo Becker, Jan Peters, Oleg Arenz
- Local PDF: not downloaded

## Linked summary

- [[summaries/1020 - Floating-Base Deep Lagrangian Networks]]

## Concepts

- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/physics-informed|Physics Informed]]

## Abstract

Grey-box methods for system identification combine deep learning with physics-informed constraints,
capturing complex dependencies while improving out-of-distribution generalization. Despite the
growing importance of floating-base systems such as humanoids and quadrupeds, current grey-box
models ignore their specific physical constraints. For instance, the inertia matrix is not only
positive definite but also exhibits branch-induced sparsity and input independence. Moreover, the
6x6 composite spatial inertia of the floating base inherits properties of single-rigid-body inertia
matrices. As we show, this includes the triangle inequality on the eigenvalues of the composite
rotational inertia. To address the lack of physical consistency in deep learning models of
floating-base systems, we introduce a parameterization of inertia matrices that satisfies all these
constraints. Inspired by Deep Lagrangian Networks (DeLaN), we train neural networks to predict
physically plausible inertia matrices that minimize inverse dynamics error under Lagrangian
mechanics. For evaluation, we collected and released a dataset on multiple quadrupeds and humanoids.
In these experiments, our Floating-Base Deep Lagrangian Networks (FeLaN) achieve better overall
performance on both simulated and real robots, while providing greater physical interpretability.

