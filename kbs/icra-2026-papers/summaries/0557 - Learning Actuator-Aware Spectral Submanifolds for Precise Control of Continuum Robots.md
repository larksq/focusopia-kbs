---
doc_type: short
full_text: sources/0557 - Learning Actuator-Aware Spectral Submanifolds for Precise Control of Continuum Robots.md
---

# 0557. Learning Actuator-Aware Spectral Submanifolds for Precise Control of Continuum Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Learning Actuator-Aware Spectral Submanifolds for Precise Control of Continuum Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.23044v1
- PDF: https://arxiv.org/pdf/2603.23044v1

## Abstract-backed summary

Continuum robots exhibit high-dimensional, nonlinear dynamics which are often coupled with their
actuation mechanism. Spectral submanifold (SSM) reduction has emerged as a leading method for
reducing high-dimensional nonlinear dynamical systems to low-dimensional invariant manifolds. Our
proposed control-augmented SSMs (caSSMs) extend this methodology by explicitly incorporating control
inputs into the state representation, enabling these models to capture nonlinear state-input
couplings. Training these models relies solely on controlled decay trajectories of the
actuator-augmented state, thereby removing the additional actuation-calibration step commonly needed
by prior SSM-for-control methods. We learn a compact caSSM model for a tendon-driven trunk robot,
enabling real-time control and reducing open-loop prediction error by 40% compared to existing
methods. In closed-loop experiments with model predictive control (MPC), caSSM reduces tracking
error by 52%, demonstrating improved performance against Koopman and SSM based MPC and practical
deployability on hardware continuum robots.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/precise-control|Precise Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0557 - Learning Actuator-Aware Spectral Submanifolds for Precise Control of Continuum Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Paul Leonard Wolff, Hugo Buurmeijer, Luis Pabon, John Irvin Alora, Mark Leone, Roshan S. Kaundinya, Amirhossein Kazemipour, Robert K. Katzschmann, Marco Pavone

