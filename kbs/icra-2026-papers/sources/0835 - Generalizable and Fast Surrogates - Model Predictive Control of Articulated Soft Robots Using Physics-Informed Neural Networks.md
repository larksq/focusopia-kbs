---
doc_type: source
venue: ICRA 2026
paper_index: 835
---

# 0835. Generalizable and Fast Surrogates: Model Predictive Control of Articulated Soft Robots Using Physics-Informed Neural Networks

## Provenance

- arXiv: http://arxiv.org/abs/2502.01916v3
- PDF: https://arxiv.org/pdf/2502.01916v3
- Authors: Tim-Lukas Habich, Aran Mohammad, Simon F. G. Ehlers, Martin Bensch, Thomas Seel, Moritz Schappler
- Local PDF: not downloaded

## Linked summary

- [[summaries/0835 - Generalizable and Fast Surrogates - Model Predictive Control of Articulated Soft Robots Using Physics-Informed Neural Networks]]

## Concepts

- [[concepts/physics-informed|Physics Informed]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/soft-robots|Soft Robots]]

## Abstract

Soft robots can revolutionize several applications with high demands on dexterity and safety. When
operating these systems, real-time estimation and control require fast and accurate models. However,
prediction with first-principles (FP) models is slow, and learned black-box models have poor
generalizability. Physics-informed machine learning offers excellent advantages here, but it is
currently limited to simple, often simulated systems without considering changes after training. We
propose physics-informed neural networks (PINNs) for articulated soft robots (ASRs) with a focus on
data efficiency. The amount of expensive real-world training data is reduced to a minimum -- one
dataset in one system domain. Two hours of data in different domains are used for a comparison
against two gold-standard approaches: In contrast to a recurrent neural network, the PINN provides a
high generalizability. The prediction speed of an accurate FP model is exceeded with the PINN by up
to a factor of 467 at slightly reduced accuracy. This enables nonlinear model predictive control
(MPC) of a pneumatic ASR. Accurate position tracking with the MPC running at 47 Hz is achieved in
six dynamic experiments.

