---
doc_type: source
venue: ICRA 2026
paper_index: 134
---

# 0134. Uncertainty-Aware Adaptive Dynamics for Underwater Vehicle�Manipulator Robots

## Provenance

- arXiv: http://arxiv.org/abs/2603.06548v1
- PDF: https://arxiv.org/pdf/2603.06548v1
- Authors: Edward Morgan, Nenyi K Dadson, Corina Barbalata
- Local PDF: not downloaded

## Linked summary

- [[summaries/0134 - Uncertainty-Aware Adaptive Dynamics for Underwater Vehicle�Manipulator Robots]]

## Concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/robots-this|Robots This]]

## Abstract

Accurate and adaptive dynamic models are critical for underwater vehicle-manipulator systems where
hydrodynamic effects induce time-varying parameters. This paper introduces a novel uncertainty-aware
adaptive dynamics model framework that remains linear in lumped vehicle and manipulator parameters,
and embeds convex physical consistency constraints during online estimation. Moving horizon
estimation is used to stack horizon regressors, enforce realizable inertia, damping, friction, and
hydrostatics, and quantify uncertainty from parameter evolution. Experiments on a BlueROV2 Heavy
with a 4-DOF manipulator demonstrate rapid convergence and calibrated predictions. Manipulator fits
achieve R2 = 0.88 to 0.98 with slopes near unity, while vehicle surge, heave, and roll are
reproduced with good fidelity under stronger coupling and noise. Median solver time is approximately
0.023 s per update, confirming online feasibility. A comparison against a fixed parameter model
shows consistent reductions in MAE and RMSE across degrees of freedom. Results indicate physically
plausible parameters and confidence intervals with near 100% coverage, enabling reliable feedforward
control and simulation in underwater environments.

