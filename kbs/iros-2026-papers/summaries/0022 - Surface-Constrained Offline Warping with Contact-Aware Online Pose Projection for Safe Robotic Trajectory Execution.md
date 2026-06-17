---
doc_type: short
full_text: sources/0022 - Surface-Constrained Offline Warping with Contact-Aware Online Pose Projection for Safe Robotic Trajectory Execution.md
---

# 0022. Surface-Constrained Offline Warping with Contact-Aware Online Pose Projection for Safe Robotic Trajectory Execution

**Source type:** IROS 2026 accepted arXiv paper
**Paper title:** Surface-Constrained Offline Warping with Contact-Aware Online Pose Projection for Safe Robotic Trajectory Execution
**Venue:** IROS 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.26711v1
- PDF: https://arxiv.org/pdf/2603.26711v1

## Abstract-backed summary

Robotic manipulation tasks that require repeated tool motion along curved surfaces frequently arise
in surface finishing, inspection, and guided interaction. In practice, nominal motion primitives are
often designed independently of the deployment surface and later reused across varying geometries.
Directly tiling such primitives onto nonplanar surfaces introduces geometric inconsistencies,
leading to interpenetration, orientation discontinuities, and cumulative drift over repeated cycles.
We present a two-stage framework that separates geometric embedding from execution-level regulation.
An offline surface-constrained warping operator embeds a nominal periodic primitive onto curved
surfaces through asymmetric diffeomorphic deformation of dual-track waypoints and axis-consistent
orientation completion, producing a surface-adapted reference trajectory. An online contact-aware
projection operator then enforces bounded deviation relative to this reference using FSR-driven
disturbance adaptation and a conic orientation safety constraint. Experiments across multiple
analytic surface families and real-robot validation on a sinusoidal surface demonstrate improved
geometric continuity, reduced large orientation jumps, and robust contact maintenance compared with
direct tiling. These results show that decoupling offline geometric remapping from lightweight
online projection enables stable and repeatable surface-embedded trajectory execution under
sensor-lite feedbacks.

## Key concepts

- [[concepts/adapting-robotic-agents-through|Adapting Robotic Agents Through]]
- [[concepts/agents-through-online|Agents Through Online]]
- [[concepts/along-curved-surfaces|Along Curved Surfaces]]
- [[concepts/along-curved-surfaces-frequently|Along Curved Surfaces Frequently]]

## Source note

- [[sources/0022 - Surface-Constrained Offline Warping with Contact-Aware Online Pose Projection for Safe Robotic Trajectory Execution]]

## Notes

- The paper is an accepted IROS 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB.
- Authors: Farong Wang, Sai Swaminathan, Fei Liu

