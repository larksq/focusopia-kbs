---
doc_type: source
venue: ICRA 2026
paper_index: 914
---

# 0914. Reference-Free Sampling-Based Model Predictive Control

## Provenance

- arXiv: http://arxiv.org/abs/2511.19204v3
- PDF: https://arxiv.org/pdf/2511.19204v3
- Authors: Fabian Schramm, Pierre Fabre, Nicolas Perrin-Gilbert, Justin Carpentier
- Local PDF: not downloaded

## Linked summary

- [[summaries/0914 - Reference-Free Sampling-Based Model Predictive Control]]

## Concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/time-control|Time Control]]

## Abstract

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

