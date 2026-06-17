---
doc_type: short
full_text: sources/0914 - Reference-Free Sampling-Based Model Predictive Control.md
---

# 0914. Reference-Free Sampling-Based Model Predictive Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Reference-Free Sampling-Based Model Predictive Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2511.19204v3
- PDF: https://arxiv.org/pdf/2511.19204v3

## Abstract-backed summary

We present a sampling-based model predictive control (MPC) framework that enables emergent
locomotion without relying on handcrafted gait patterns or predefined contact sequences. Our method
discovers diverse motion patterns, ranging from trotting to galloping, robust standing policies,
jumping, and handstand balancing, purely through the optimization of high-level objectives. Building
on model predictive path integral (MPPI), we propose a cubic Hermite spline parameterization that
operates on position and velocity control points. Our approach enables contact-making and
contact-breaking strategies that adapt automatically to task requirements, requiring only a limited
number of sampled trajectories. This sample efficiency enables real-time control on standard CPU
hardware, eliminating the GPU acceleration typically required by other state-of-the-art MPPI
methods. We validate our approach on the Go2 quadrupedal robot, demonstrating a range of emergent
gaits and basic jumping capabilities. In simulation, we further showcase more complex behaviors,
such as backflips, dynamic handstand balancing and locomotion on a Humanoid, all without requiring
reference tracking or offline pre-training.

## Key concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/time-control|Time Control]]

## Source note

- [[sources/0914 - Reference-Free Sampling-Based Model Predictive Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fabian Schramm, Pierre Fabre, Nicolas Perrin-Gilbert, Justin Carpentier

