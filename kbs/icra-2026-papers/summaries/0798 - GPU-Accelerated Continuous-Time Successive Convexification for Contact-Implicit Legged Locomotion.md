---
doc_type: short
full_text: sources/0798 - GPU-Accelerated Continuous-Time Successive Convexification for Contact-Implicit Legged Locomotion.md
---

# 0798. GPU-Accelerated Continuous-Time Successive Convexification for Contact-Implicit Legged Locomotion

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GPU-Accelerated Continuous-Time Successive Convexification for Contact-Implicit Legged Locomotion
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2604.09993v1
- PDF: https://arxiv.org/pdf/2604.09993v1

## Abstract-backed summary

Contact-implicit trajectory optimization (CITO) enables the automatic discovery of contact
sequences, but most methods rely on fine time discretization to capture all contact events
accurately, which increases problem size and runtime while tying solution quality to grid
resolution. We extend the recently proposed sequential convex programming (SCP) approach for
trajectory optimization, continuous-time successive convexification (ct-SCvx), to CITO by
introducing integral cross-complementarity constraints, which eliminate the risk of missing contact
events between discretization nodes while preserving the flexibility of contact mode changes. The
resulting framework, contact-implicit successive convexification (ci-SCvx), models full multibody
dynamics in maximal coordinates, including stick-slip friction and partially elastic impacts. To
handle complementarity constraints, we embed a backtracking homotopy scheme within SCP for reliable
convergence. We implement this framework in a stand-alone Python software, leveraging JAX for GPU
acceleration and a custom canonical-form parser for the convex subproblems of SCP to avoid the
overhead of general-purpose modeling tools such as CVXPY. We demonstrate ci-SCvx on diverse
legged-locomotion tasks. In particular, we validate the approach in MuJoCo with the Gymnasium
HalfCheetah model against the MuJoCo MPC baseline, showing that a tracking simulation with the
optimized torque profiles from ci-SCvx produces physically consistent trajectories with lesser
energy consumption. We also show that the resulting software achieves faster solve times than
existing state-of-the-art SCP implementations by over an order of magnitude, thereby demonstrating a
practically important contribution to scalable real-time trajectory optimization.

## Key concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/contact-rich-tasks|Contact Rich Tasks]]

## Source note

- [[sources/0798 - GPU-Accelerated Continuous-Time Successive Convexification for Contact-Implicit Legged Locomotion]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Samuel C. Buckner, Purnanand Elango

