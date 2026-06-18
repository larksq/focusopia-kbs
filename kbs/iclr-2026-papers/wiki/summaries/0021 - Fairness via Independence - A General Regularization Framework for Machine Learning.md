---
doc_type: short
full_text: sources/0021 - Fairness via Independence - A General Regularization Framework for Machine Learning.md
---

# Fairness via Independence: A General Regularization Framework for Machine Learning

## Summary
This paper proposes a general, model-agnostic framework for improving fairness in machine learning by reducing dependence between model predictions and sensitive attributes. The core idea is to treat fairness as an [[concepts/independence]] problem and optimize for statistical independence using the **Cauchy–Schwarz (CS) Divergence** as the dependence measure.

## Main Contribution
The paper argues that many fairness methods fall into two broad groups:

1. **Definition-specific fairness constraints** — effective but limited in generality.
2. **Dependence-minimization methods** — more flexible, but often highly sensitive to the chosen divergence or distance measure.

To address this, the authors introduce a unified regularization framework that encourages independence between predictions and sensitive features in a principled way.

## Key Ideas
- **Fairness as independence:** If predictions are statistically independent of sensitive attributes, group-level disparities can be reduced.
- **General regularization framework:** The method can be attached to different models without requiring task-specific fairness definitions.
- **CS Divergence as the dependence measure:** The paper uses [[concepts/cauchy-schwarz-divergence]] because prior work suggests it offers a tighter theoretical bound than alternatives.
- **Model-agnostic design:** The framework is intended to be broadly applicable across learning settings.

## Findings
The authors evaluate their approach on:
- four tabular datasets
- one image dataset

Across these benchmarks, the method consistently:
- improves multiple fairness metrics
- maintains competitive predictive accuracy

## Why It Matters
This work contributes to [[concepts/fairness-in-machine-learning]] by showing that fairness objectives can be framed as a statistical dependence minimization problem with a carefully chosen divergence. The paper highlights that not only the fairness goal, but also the **choice of dependence measure**, is important for reliable performance.

## Related Concepts
- [[concepts/loss-design]]
- [[concepts/label-correlation]]
- [[concepts/preference-based-optimization]]
- [[concepts/stochastic-optimization]]
- [[concepts/fairness-in-machine-learning]]
- [[concepts/statistical-independence]]
- [[concepts/dependence-measures]]
- [[concepts/cauchy-schwarz-divergence]]
- [[concepts/bias-mitigation]]

## Source Links
- OpenReview: https://openreview.net/forum?id=sbEb0Ld6MK
- PDF: https://openreview.net/pdf/3a929ce3b9a24cc34fdd96f63e4eab9a870dd5d0.pdf

## Metadata
- Venue: ICLR 2026 Poster
- Authors: Yezi Liu, Hanning Chen, Wenjun Huang, Yang Ni, Mohsen Imani
- Area: alignment, fairness, safety, privacy, and societal considerations