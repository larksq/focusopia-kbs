---
doc_type: source
venue: ICRA 2026
paper_index: 171
---

# 0171. Contact-Aware Safety in Soft Robots Using High-Order Control Barrier and Lyapunov Functions

## Provenance

- arXiv: http://arxiv.org/abs/2505.03841v3
- PDF: https://arxiv.org/pdf/2505.03841v3
- Authors: Kiwan Wong, Maximilian Stölzle, Wei Xiao, Cosimo Della Santina, Daniela Rus, Gioele Zardini
- Local PDF: not downloaded

## Linked summary

- [[summaries/0171 - Contact-Aware Safety in Soft Robots Using High-Order Control Barrier and Lyapunov Functions]]

## Concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/soft-robots|Soft Robots]]

## Abstract

Robots operating alongside people, particularly in sensitive scenarios such as aiding the elderly
with daily tasks or collaborating with workers in manufacturing, must guarantee safety and cultivate
user trust. Continuum soft manipulators promise safety through material compliance, but as designs
evolve for greater precision, payload capacity, and speed, and increasingly incorporate rigid
elements, their injury risk resurfaces. In this letter, we introduce a comprehensive High-Order
Control Barrier Function (HOCBF) + High-Order Control Lyapunov Function (HOCLF) framework that
enforces strict contact force limits across the entire soft-robot body during environmental
interactions. Our approach combines a differentiable Piecewise Cosserat-Segment (PCS) dynamics model
with a convex-polygon distance approximation metric, named Differentiable Conservative Separating
Axis Theorem (DCSAT), based on the soft robot geometry to enable real-time, whole-body collision
detection, resolution, and enforcement of the safety constraints. By embedding HOCBFs into our
optimization routine, we guarantee safety, allowing, for instance, safe navigation in operational
space under HOCLF-driven motion objectives. Extensive planar simulations demonstrate that our method
maintains safety-bounded contacts while achieving precise shape and task-space regulation. This work
thus lays a foundation for the deployment of soft robots in human-centric environments with provable
safety and performance.

