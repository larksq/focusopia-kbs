---
doc_type: short
full_text: sources/0034 - Asymptotically Stable Gait Generation and Instantaneous Walkability Determination for Planar Almost Linear Biped with Knees.md
---

# 0034. Asymptotically Stable Gait Generation and Instantaneous Walkability Determination for Planar Almost Linear Biped with Knees

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Asymptotically Stable Gait Generation and Instantaneous Walkability Determination for Planar Almost Linear Biped with Knees
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.12274v1
- PDF: https://arxiv.org/pdf/2604.12274v1

## Abstract-backed summary

A class of planar bipedal robots with unique mechanical properties has been proposed, where all
links are balanced around the hip joint, preventing natural swinging motion due to gravity. A common
property of their equations of motion is that the inertia matrix is a constant matrix, there are no
nonlinear velocity terms, and the gravity term contains simple nonlinear terms. By performing a
Taylor expansion of the gravity term and making a linear approximation, it is easy to derive a
linearized model, and calculations for future states or walkability determination can be performed
instantaneously without the need for numerical integration. This paper extends the method to a
planar biped robot model with knees. First, we derive the equations of motion, constraint
conditions, and inelastic collisions for a planar 6-DOF biped robot, design its control system, and
numerically generate a stable bipedal gait on a horizontal plane. Next, we reduce the equations of
motion to a 3-DOF model, and derive a linearized model by approximating the gravity term as linear
around the expansion point for the thigh frame angle. Through numerical simulations, we demonstrate
that calculations for future states and walkability determination can be completed in negligible
time. By applying control inputs to the obtained model, performing state-space realization, and then
discretizing it, instantaneous walkability determination through iterative calculation becomes
possible. Through detailed gait analysis, we discuss how the knee joint flexion angle and the
expansion point affect the accuracy of the linear approximation, and the issues that arise when
descending a small step.

## Key concepts

- [[concepts/almost-surely|Almost Surely]]
- [[concepts/almost-surely-asymptotically|Almost Surely Asymptotically]]
- [[concepts/has-been|Has Been]]

## Source note

- [[sources/0034 - Asymptotically Stable Gait Generation and Instantaneous Walkability Determination for Planar Almost Linear Biped with Knees]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Fumihiko Asano, Ning Lei, Taiki Sedoguchi

