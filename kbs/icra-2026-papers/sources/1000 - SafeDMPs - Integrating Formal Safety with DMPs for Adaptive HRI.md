---
doc_type: source
venue: ICRA 2026
paper_index: 1000
---

# 1000. SafeDMPs: Integrating Formal Safety with DMPs for Adaptive HRI

## Provenance

- arXiv: http://arxiv.org/abs/2603.29708v1
- PDF: https://arxiv.org/pdf/2603.29708v1
- Authors: Soumyodipta Nath, Pranav Tiwari, Ravi Prakash
- Local PDF: not downloaded

## Linked summary

- [[summaries/1000 - SafeDMPs - Integrating Formal Safety with DMPs for Adaptive HRI]]

## Concepts

- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/central-challenge|Central Challenge]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]

## Abstract

Robots operating in human-centric environments must be both robust to disturbances and provably safe
from collisions. Achieving these properties simultaneously and efficiently remains a central
challenge. While Dynamic Movement Primitives (DMPs) offer inherent stability and generalization from
single demonstrations, they lack formal safety guarantees. Conversely, formal methods like Control
Barrier Functions (CBFs) provide provable safety but often rely on computationally expensive,
real-time optimization, hindering their use in high-frequency control. This paper introduces
SafeDMPs, a novel framework that resolves this trade-off. We integrate the closed-form efficiency
and dynamic robustness of DMPs with a provably safe, non-optimization-based control law derived from
Spatio-Temporal Tubes (STTs). This synergy allows us to generate motions that are not only robust to
perturbations and adaptable to new goals, but also guaranteed to avoid static and dynamic obstacles.
Our approach achieves a closed-form solution for a problem that traditionally requires online
optimization. Experimental results on a 7-DOF robot manipulator demonstrate that SafeDMPs is orders
of magnitude faster and more accurate than optimization-based baselines, making it an ideal solution
for real-time, safe, and collaborative robotics.

