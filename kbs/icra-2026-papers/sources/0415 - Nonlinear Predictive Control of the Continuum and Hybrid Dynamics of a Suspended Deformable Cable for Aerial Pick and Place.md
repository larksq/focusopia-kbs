---
doc_type: source
venue: ICRA 2026
paper_index: 415
---

# 0415. Nonlinear Predictive Control of the Continuum and Hybrid Dynamics of a Suspended Deformable Cable for Aerial Pick and Place

## Provenance

- arXiv: http://arxiv.org/abs/2602.17199v1
- PDF: https://arxiv.org/pdf/2602.17199v1
- Authors: Antonio Rapuano, Yaolei Shen, Federico Califano, Chiara Gabellieri, Antonio Franchi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0415 - Nonlinear Predictive Control of the Continuum and Hybrid Dynamics of a Suspended Deformable Cable for Aerial Pick and Place]]

## Concepts

- [[concepts/aerial-vehicles|Aerial Vehicles]]
- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

This paper presents a framework for aerial manipulation of an extensible cable that combines a
high-fidelity model based on partial differential equations (PDEs) with a reduced-order
representation suitable for real-time control. The PDEs are discretised using a finite-difference
method, and proper orthogonal decomposition is employed to extract a reduced-order model (ROM) that
retains the dominant deformation modes while significantly reducing computational complexity. Based
on this ROM, a nonlinear model predictive control scheme is formulated, capable of stabilizing cable
oscillations and handling hybrid transitions such as payload attachment and detachment. Simulation
results confirm the stability, efficiency, and robustness of the ROM, as well as the effectiveness
of the controller in regulating cable dynamics under a range of operating conditions. Additional
simulations illustrate the application of the ROM for trajectory planning in constrained
environments, demonstrating the versatility of the proposed approach. Overall, the framework enables
real-time, dynamics-aware control of unmanned aerial vehicles (UAVs) carrying suspended flexible
cables.

