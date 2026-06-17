---
doc_type: short
full_text: sources/0414 - Beyond Collision Cones - Dynamic Obstacle Avoidance for Nonholonomic Robots Via Dynamic Parabolic Control Barrier Functions.md
---

# 0414. Beyond Collision Cones: Dynamic Obstacle Avoidance for Nonholonomic Robots Via Dynamic Parabolic Control Barrier Functions

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Beyond Collision Cones: Dynamic Obstacle Avoidance for Nonholonomic Robots Via Dynamic Parabolic Control Barrier Functions
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.01402v2
- PDF: https://arxiv.org/pdf/2510.01402v2

## Abstract-backed summary

Control Barrier Functions (CBFs) are a powerful tool for ensuring the safety of autonomous systems,
yet applying them to nonholonomic robots in cluttered, dynamic environments remains an open
challenge. State-of-the-art methods often rely on collision-cone or velocity-obstacle constraints
which, by only considering the angle of the relative velocity, are inherently conservative and can
render the CBF-based quadratic program infeasible, particularly in dense scenarios. To address this
issue, we propose a Dynamic Parabolic Control Barrier Function (DPCBF) that defines the safe set
using a parabolic boundary. The parabola's vertex and curvature dynamically adapt based on both the
distance to an obstacle and the magnitude of the relative velocity, creating a less restrictive
safety constraint. We prove that the proposed DPCBF is valid for a kinematic bicycle model subject
to input constraints. Extensive comparative simulations demonstrate that our DPCBF-based controller
significantly enhances navigation success rates and QP feasibility compared to baseline methods. Our
approach successfully navigates through dense environments with up to 100 dynamic obstacles,
scenarios where collision cone-based methods fail due to infeasibility.

## Key concepts

- [[concepts/barrier-functions|Barrier Functions]]
- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/dynamic-environments|Dynamic Environments]]

## Source note

- [[sources/0414 - Beyond Collision Cones - Dynamic Obstacle Avoidance for Nonholonomic Robots Via Dynamic Parabolic Control Barrier Functions]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hun Kuk Park, Taekyung Kim, Dimitra Panagou

