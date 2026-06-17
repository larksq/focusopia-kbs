---
doc_type: short
full_text: sources/0024 - Physically Accurate Rigid-Body Dynamics in Particle-Based Simulation.md
---

# 0024. Physically Accurate Rigid-Body Dynamics in Particle-Based Simulation

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Physically Accurate Rigid-Body Dynamics in Particle-Based Simulation
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.14634v3
- PDF: https://arxiv.org/pdf/2603.14634v3

## Abstract-backed summary

Robotics demands simulation that can reason about the diversity of real-world physical interactions,
from rigid to deformable objects and fluids. Current simulators address this by stitching together
multiple subsolvers for different material types, resulting in a compositional architecture that
complicates physical reasoning. Particle-based simulators offer a compelling alternative,
representing all materials through a single unified formulation that enables seamless cross-material
interactions. Among particle-based simulators, position-based dynamics (PBD) is a popular solver
known for its computational efficiency and visual plausibility. However, its lack of physical
accuracy has limited its adoption in robotics. To leverage the benefits of particle-based solvers
while meeting the physical fidelity demands of robotics, we introduce PBD-R, a revised PBD
formulation that enforces physically accurate rigid-body dynamics through a novel
momentum-conservation constraint and a modified velocity update. Additionally, we introduce a
solver-agnostic benchmark with analytical solutions to evaluate physical accuracy. Using this
benchmark, we show that PBD-R significantly outperforms PBD and achieves competitive accuracy with
MuJoCo while requiring less computation.

## Key concepts

- [[concepts/accurate-rigid|Accurate Rigid]]
- [[concepts/accurate-rigid-body|Accurate Rigid Body]]
- [[concepts/accurate-rigid-body-dynamics|Accurate Rigid Body Dynamics]]
- [[concepts/accurate-time-control-while|Accurate Time Control While]]

## Source note

- [[sources/0024 - Physically Accurate Rigid-Body Dynamics in Particle-Based Simulation]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Ava Abderezaei, Nataliya Nechyporenko, Joseph Miceli, Gilberto Briscoe-Martinez, Alessandro Roncone

