---
doc_type: short
full_text: sources/0527 - Real-Time and Accurate Collision-Free Teleoperation Via Differentiable Constraint-Based Trajectory Planning.md
---

# 0527. Real-Time and Accurate Collision-Free Teleoperation Via Differentiable Constraint-Based Trajectory Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Real-Time and Accurate Collision-Free Teleoperation Via Differentiable Constraint-Based Trajectory Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2606.08725v1
- PDF: https://arxiv.org/pdf/2606.08725v1

## Abstract-backed summary

In teleoperation, the human operator typically controls only the end-effector pose, which often
leads to self-collisions of the manipulator and collisions with environmental obstacles, since
joints and links are not controlled individually. A common strategy to mitigate this issue is to
enhance the operator's input using optimal-control-based trajectory planning. As derivative-based
solvers require differentiable constraints, existing approaches either approximate robots and
obstacles with spheres, reducing geometric accuracy, or approximate derivatives, degrading
convergence and increasing computation times. We address these limitations by adapting a recent
formulation of differentiable collision-avoidance constraints, based on duality in convex
optimization, to the teleoperation setting. The robot is approximated with capsules and the
environment with polytopes. We compare the resulting trajectory planning method against
state-of-the-art techniques in simulation with varying numbers of obstacles and evaluate it on a
UR5e manipulator in a real-world teleoperation test. Results show that our approach achieves lower
computation times while enabling more accurate obstacle modeling, leading to smoother and
collision-free end-effector teleoperation.

## Key concepts

- [[concepts/collision-free|Collision Free]]
- [[concepts/planning-control|Planning Control]]
- [[concepts/planning-that|Planning That]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0527 - Real-Time and Accurate Collision-Free Teleoperation Via Differentiable Constraint-Based Trajectory Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Max Grobbel, Tristan Schneider, Daniel Flögel, Sören Hohmann

