---
doc_type: short
full_text: sources/0384 - DQ-NMPC - Dual-Quaternion NMPC for Quadrotor Flight.md
---

# 0384. DQ-NMPC: Dual-Quaternion NMPC for Quadrotor Flight

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** DQ-NMPC: Dual-Quaternion NMPC for Quadrotor Flight
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.11525v1
- PDF: https://arxiv.org/pdf/2510.11525v1

## Abstract-backed summary

MAVs have great potential to assist humans in complex tasks, with applications ranging from
logistics to emergency response. Their agility makes them ideal for operations in complex and
dynamic environments. However, achieving precise control in agile flights remains a significant
challenge, particularly due to the underactuated nature of quadrotors and the strong coupling
between their translational and rotational dynamics. In this work, we propose a novel NMPC framework
based on dual-quaternions (DQ-NMPC) for quadrotor flight. By representing both quadrotor dynamics
and the pose error directly on the dual-quaternion manifold, our approach enables a compact and
globally non-singular formulation that captures the quadrotor coupled dynamics. We validate our
approach through simulations and real-world experiments, demonstrating better numerical conditioning
and significantly improved tracking performance, with reductions in position and orientation errors
of up to 56.11% and 56.77%, compared to a conventional baseline NMPC method. Furthermore, our
controller successfully handles aggressive trajectories, reaching maximum speeds up to 13.66 m/s and
accelerations reaching 4.2 g within confined space conditions of dimensions 11m x 4.5m x 3.65m under
which the baseline controller fails.

## Key concepts

- [[concepts/complex-tasks|Complex Tasks]]
- [[concepts/dynamic-environments|Dynamic Environments]]
- [[concepts/environments-however|Environments However]]
- [[concepts/precise-control|Precise Control]]

## Source note

- [[sources/0384 - DQ-NMPC - Dual-Quaternion NMPC for Quadrotor Flight]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Luis F. Recalde, Dhruv Agrawal, Jon Arrizabalaga, Guanrui Li

