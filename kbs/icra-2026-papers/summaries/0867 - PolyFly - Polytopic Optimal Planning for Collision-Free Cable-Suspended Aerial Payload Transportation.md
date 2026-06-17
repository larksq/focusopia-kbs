---
doc_type: short
full_text: sources/0867 - PolyFly - Polytopic Optimal Planning for Collision-Free Cable-Suspended Aerial Payload Transportation.md
---

# 0867. PolyFly: Polytopic Optimal Planning for Collision-Free Cable-Suspended Aerial Payload Transportation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** PolyFly: Polytopic Optimal Planning for Collision-Free Cable-Suspended Aerial Payload Transportation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.15226v2
- PDF: https://arxiv.org/pdf/2510.15226v2

## Abstract-backed summary

Aerial transportation robots using suspended cables have emerged as versatile platforms for disaster
response and rescue operations. To maximize the capabilities of these systems, robots need to
aggressively fly through tightly constrained environments, such as dense forests and structurally
unsafe buildings, while minimizing flight time and avoiding obstacles. Existing methods
geometrically over-approximate the vehicle and obstacles, leading to conservative maneuvers and
increased flight times. We eliminate these restrictions by proposing PolyFly, an optimal global
planner which considers a non-conservative representation for aerial transportation by modeling each
physical component of the environment, and the robot (quadrotor, cable and payload), as independent
polytopes. We further increase the model accuracy by incorporating the attitude of the physical
components by constructing orientation-aware polytopes. The resulting optimal control problem is
efficiently solved by converting the polytope constraints into smooth differentiable constraints via
duality theory. We compare our method against the existing state-of-the-art approach in eight
maze-like environments and show that PolyFly produces faster trajectories in each scenario. We also
experimentally validate our proposed approach on a real quadrotor with a suspended payload,
demonstrating the practical reliability and accuracy of our method.

## Key concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/collision-free|Collision Free]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]

## Source note

- [[sources/0867 - PolyFly - Polytopic Optimal Planning for Collision-Free Cable-Suspended Aerial Payload Transportation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mrunal Sarvaiya, Guanrui Li, Giuseppe Loianno

