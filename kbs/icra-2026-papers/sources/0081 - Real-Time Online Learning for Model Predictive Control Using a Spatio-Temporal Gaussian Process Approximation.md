---
doc_type: source
venue: ICRA 2026
paper_index: 81
---

# 0081. Real-Time Online Learning for Model Predictive Control Using a Spatio-Temporal Gaussian Process Approximation

## Provenance

- arXiv: http://arxiv.org/abs/2603.17632v1
- PDF: https://arxiv.org/pdf/2603.17632v1
- Authors: Lars Bartels, Amon Lahr, Andrea Carron, Melanie N. Zeilinger
- Local PDF: not downloaded

## Linked summary

- [[summaries/0081 - Real-Time Online Learning for Model Predictive Control Using a Spatio-Temporal Gaussian Process Approximation]]

## Concepts

- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/spatio-temporal|Spatio Temporal]]
- [[concepts/time-control|Time Control]]

## Abstract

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

