---
doc_type: short
full_text: sources/2031 - Single-Round Scalable Analytic Federated Learning.md
---

# 2031. Single-Round Scalable Analytic Federated Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Single-Round Scalable Analytic Federated Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Bacellar_Single-Round_Scalable_Analytic_Federated_Learning_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Bacellar_Single-Round_Scalable_Analytic_Federated_Learning_CVPR_2026_paper.pdf

## Abstract-backed summary

Federated Learning (FL) is plagued by two key challenges: high communication overhead and
performance collapse on heterogeneous (non-IID) data. Analytic FL (AFL) provides a single-round,
data distribution invariant solution, but is limited to linear models. Subsequent non-linear
approaches, like DeepAFL, regain accuracy but sacrifice the single-round benefit. In this work, we
break this trade-off. We propose SAFLe, a framework that achieves scalable non-linear expressivity
by introducing a structured head of bucketed features and sparse, grouped embeddings. We prove this
non-linear architecture is mathematically equivalent to a high-dimensional linear regression. This
key equivalence allows SAFLe to be solved with AFL's single-shot, invariant aggregation law.
Empirically, SAFLe establishes a new state-of-the-art for analytic FL, significantly outperforming
both linear AFL and multi-round DeepAFL in accuracy across all benchmarks, demonstrating a highly
efficient and scalable solution for federated vision.

## Key concepts

- [[concepts/federated-learning|Federated Learning]]
- [[concepts/privacy-preserving-machine-learning|Privacy-Preserving Machine Learning]]

## Source note

- [[sources/2031 - Single-Round Scalable Analytic Federated Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Bacellar, Alan T. L., Munir, Mustafa, França, Felipe M. G., Lima, Priscila M. V., Marculescu, Radu, John, Lizy K.

