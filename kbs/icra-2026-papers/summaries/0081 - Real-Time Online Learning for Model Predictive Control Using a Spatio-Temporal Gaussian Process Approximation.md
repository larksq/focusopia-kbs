---
doc_type: short
full_text: sources/0081 - Real-Time Online Learning for Model Predictive Control Using a Spatio-Temporal Gaussian Process Approximation.md
---

# 0081. Real-Time Online Learning for Model Predictive Control Using a Spatio-Temporal Gaussian Process Approximation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Real-Time Online Learning for Model Predictive Control Using a Spatio-Temporal Gaussian Process Approximation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.17632v1
- PDF: https://arxiv.org/pdf/2603.17632v1

## Abstract-backed summary

Learning-based model predictive control (MPC) can enhance control performance by correcting for
model inaccuracies, enabling more precise state trajectory predictions than traditional MPC. A
common approach is to model unknown residual dynamics as a Gaussian process (GP), which leverages
data and also provides an estimate of the associated uncertainty. However, the high computational
cost of online learning poses a major challenge for real-time GP-MPC applications. This work
presents an efficient implementation of an approximate spatio-temporal GP model, offering online
learning at constant computational complexity. It is optimized for GP-MPC, where it enables improved
control performance by learning more accurate system dynamics online in real-time, even for
time-varying systems. The performance of the proposed method is demonstrated by simulations and
hardware experiments in the exemplary application of autonomous miniature racing.

## Key concepts

- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/spatio-temporal|Spatio Temporal]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0081 - Real-Time Online Learning for Model Predictive Control Using a Spatio-Temporal Gaussian Process Approximation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lars Bartels, Amon Lahr, Andrea Carron, Melanie N. Zeilinger

