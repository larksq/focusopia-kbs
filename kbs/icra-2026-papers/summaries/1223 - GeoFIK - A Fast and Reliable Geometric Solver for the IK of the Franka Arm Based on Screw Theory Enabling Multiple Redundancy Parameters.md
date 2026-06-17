---
doc_type: short
full_text: sources/1223 - GeoFIK - A Fast and Reliable Geometric Solver for the IK of the Franka Arm Based on Screw Theory Enabling Multiple Redundancy Parameters.md
---

# 1223. GeoFIK: A Fast and Reliable Geometric Solver for the IK of the Franka Arm Based on Screw Theory Enabling Multiple Redundancy Parameters

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GeoFIK: A Fast and Reliable Geometric Solver for the IK of the Franka Arm Based on Screw Theory Enabling Multiple Redundancy Parameters
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2503.03992v2
- PDF: https://arxiv.org/pdf/2503.03992v2

## Abstract-backed summary

Modern robotics applications require an inverse kinematics (IK) solver that is fast, robust and
consistent, and that provides all possible solutions. Currently, the Franka robot arm is the most
widely used manipulator in robotics research. With 7 DOFs, the IK of this robot is not only complex
due to its 1-DOF redundancy, but also due to the link offsets at the wrist and elbow. Due to this
complexity, none of the Franka IK solvers available in the literature provide satisfactory results
when used in real-world applications. Therefore, in this paper we introduce GeoFIK (Geometric Franka
IK), an analytical IK solver that allows the use of different joint variables to resolve the
redundancy. The approach uses screw theory to describe the entire geometry of the robot, allowing
the computation of the Jacobian matrix prior to computation of joint angles. All singularities are
identified and handled. As an example of how the geometric elements obtained by the IK can be
exploited, a solver with the swivel angle as the free variable is provided. Several experiments are
carried out to validate the speed, robustness and reliability of the GeoFIK against two
state-of-the-art solvers.

## Key concepts

- [[concepts/capability-enabling|Capability Enabling]]
- [[concepts/enabling-robots|Enabling Robots]]
- [[concepts/widely-used|Widely Used]]

## Source note

- [[sources/1223 - GeoFIK - A Fast and Reliable Geometric Solver for the IK of the Franka Arm Based on Screw Theory Enabling Multiple Redundancy Parameters]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Pablo C. Lopez-Custodio, Yuhe Gong, Luis F. C. Figueredo

