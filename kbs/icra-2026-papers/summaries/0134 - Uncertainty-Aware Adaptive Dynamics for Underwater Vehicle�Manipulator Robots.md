---
doc_type: short
full_text: sources/0134 - Uncertainty-Aware Adaptive Dynamics for Underwater Vehicle�Manipulator Robots.md
---

# 0134. Uncertainty-Aware Adaptive Dynamics for Underwater Vehicle�Manipulator Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Uncertainty-Aware Adaptive Dynamics for Underwater Vehicle�Manipulator Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.06548v1
- PDF: https://arxiv.org/pdf/2603.06548v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/aware-adaptive|Aware Adaptive]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/robots-this|Robots This]]

## Source note

- [[sources/0134 - Uncertainty-Aware Adaptive Dynamics for Underwater Vehicle�Manipulator Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Edward Morgan, Nenyi K Dadson, Corina Barbalata

