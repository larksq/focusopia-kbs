---
doc_type: short
full_text: sources/0579 - Breaking Spurious Correlations - Uncertainty-Driven Causal Transformers for AU Detection.md
---

# 0579. Breaking Spurious Correlations: Uncertainty-Driven Causal Transformers for AU Detection

**Source type:** CVPR 2026 accepted paper
**Paper title:** Breaking Spurious Correlations: Uncertainty-Driven Causal Transformers for AU Detection
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Wang_Breaking_Spurious_Correlations_Uncertainty-Driven_Causal_Transformers_for_AU_Detection_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_Breaking_Spurious_Correlations_Uncertainty-Driven_Causal_Transformers_for_AU_Detection_CVPR_2026_paper.pdf

## Abstract-backed summary

Facial Action Unit (AU) detection suffers from limited annotated data, severe class imbalance, label
noise, and confounding biases, which often lead to overfitting and degraded performance. We propose
an Uncertainty-Driven Causal Transformer (UDCT) framework for robust AU detection by jointly
modeling uncertainty and causal intervention. Specifically, we parameterize Transformer attention
weights as Gaussian distributions to capture robust AU dependencies while explicitly modeling
uncertainty in attention. We further introduce an uncertainty-aware loss reweighting strategy to
alleviate the effects of class imbalance and label noise during training. In addition, we
incorporate a causal intervention module to suppress confounder-dependent AU associations and
encourage the model to focus on more stable and less biased AU relationships. Experiments on BP4D
and DISFA demonstrate that UDCT achieves competitive performance with stronger robustness under
noisy, imbalanced, and distribution-shifted settings.

## Key concepts

- [[concepts/conformal-risk-control|Conformal Risk Control]]
- [[concepts/hallucination-mitigation|Hallucination Mitigation]]
- [[concepts/trajectory-prediction|Trajectory Prediction]]

## Source note

- [[sources/0579 - Breaking Spurious Correlations - Uncertainty-Driven Causal Transformers for AU Detection]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Wang, Yuru, Zhou, Yue

