---
doc_type: short
full_text: sources/0821 - ES-HPC-MPC - Exponentially Stable Hybrid Perception Constrained MPC for Quadrotor with Suspended Payloads.md
---

# 0821. ES-HPC-MPC: Exponentially Stable Hybrid Perception Constrained MPC for Quadrotor with Suspended Payloads

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** ES-HPC-MPC: Exponentially Stable Hybrid Perception Constrained MPC for Quadrotor with Suspended Payloads
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2504.08841v2
- PDF: https://arxiv.org/pdf/2504.08841v2

## Abstract-backed summary

Aerial transportation using quadrotors with cable-suspended payloads holds great potential for
applications in disaster response, logistics, and infrastructure maintenance. However, their hybrid
and underactuated dynamics pose significant control and perception challenges. Traditional
approaches often assume a taut cable condition, limiting their effectiveness in real-world
applications where slack-to-taut transitions occur due to disturbances. We introduce ES-HPC-MPC, a
model predictive control framework that enforces exponential stability and perception-constrained
control under hybrid dynamics. Our method leverages Exponentially Stabilizing Control Lyapunov
Functions (ES-CLFs) to enforce stability during the tasks and Control Barrier Functions (CBFs) to
maintain the payload within the onboard camera's field of view (FoV). We validate our method through
both simulation and real-world experiments, demonstrating stable trajectory tracking and reliable
payload perception. We validate that our method maintains stability and satisfies perception
constraints while tracking dynamically infeasible trajectories and when the system is subjected to
hybrid mode transitions caused by unexpected disturbances.

## Key concepts

- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/perception-control|Perception Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0821 - ES-HPC-MPC - Exponentially Stable Hybrid Perception Constrained MPC for Quadrotor with Suspended Payloads]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Luis F. Recalde, Mrunal Sarvaiya, Giuseppe Loianno, Guanrui Li

