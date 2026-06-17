---
doc_type: short
full_text: sources/1000 - SafeDMPs - Integrating Formal Safety with DMPs for Adaptive HRI.md
---

# 1000. SafeDMPs: Integrating Formal Safety with DMPs for Adaptive HRI

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SafeDMPs: Integrating Formal Safety with DMPs for Adaptive HRI
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.29708v1
- PDF: https://arxiv.org/pdf/2603.29708v1

## Abstract-backed summary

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

## Key concepts

- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/central-challenge|Central Challenge]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]

## Source note

- [[sources/1000 - SafeDMPs - Integrating Formal Safety with DMPs for Adaptive HRI]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Soumyodipta Nath, Pranav Tiwari, Ravi Prakash

