---
doc_type: short
full_text: sources/0254 - Safe Whole-Body Loco-Manipulation Via Combined Model and Learning-Based Control.md
---

# 0254. Safe Whole-Body Loco-Manipulation Via Combined Model and Learning-Based Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Safe Whole-Body Loco-Manipulation Via Combined Model and Learning-Based Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.02443v1
- PDF: https://arxiv.org/pdf/2603.02443v1

## Abstract-backed summary

Simultaneous locomotion and manipulation enables robots to interact with their environment beyond
the constraints of a fixed base. However, coordinating legged locomotion with arm manipulation,
while considering safety and compliance during contact interaction remains challenging. To this end,
we propose a whole-body controller that combines a model-based admittance control for the
manipulator arm with a Reinforcement Learning (RL) policy for legged locomotion. The admittance
controller maps external wrenches--such as those applied by a human during physical
interaction--into desired end-effector velocities, allowing for compliant behavior. The velocities
are tracked jointly by the arm and leg controllers, enabling a unified 6-DoF force response. The
model-based design permits accurate force control and safety guarantees via a Reference Governor
(RG), while robustness is further improved by a Kalman filter enhanced with neural networks for
reliable base velocity estimation. We validate our approach in both simulation and hardware using
the Unitree Go2 quadruped robot with a 6-DoF arm and wrist-mounted 6-DoF Force/Torque sensor.
Results demonstrate accurate tracking of interaction-driven velocities, compliant behavior, and
safe, reliable performance in dynamic settings.

## Key concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/humanoid-whole-body|Humanoid Whole Body]]
- [[concepts/whole-body|Whole Body]]

## Source note

- [[sources/0254 - Safe Whole-Body Loco-Manipulation Via Combined Model and Learning-Based Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Alexander Schperberg, Yeping Wang, Stefano Di Cairano

