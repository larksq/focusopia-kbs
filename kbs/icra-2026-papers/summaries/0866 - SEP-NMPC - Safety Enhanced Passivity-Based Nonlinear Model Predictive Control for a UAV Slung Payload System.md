---
doc_type: short
full_text: sources/0866 - SEP-NMPC - Safety Enhanced Passivity-Based Nonlinear Model Predictive Control for a UAV Slung Payload System.md
---

# 0866. SEP-NMPC: Safety Enhanced Passivity-Based Nonlinear Model Predictive Control for a UAV Slung Payload System

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** SEP-NMPC: Safety Enhanced Passivity-Based Nonlinear Model Predictive Control for a UAV Slung Payload System
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.08860v1
- PDF: https://arxiv.org/pdf/2603.08860v1

## Abstract-backed summary

Model Predictive Control (MPC) is widely adopted for agile multirotor vehicles, yet achieving both
stability and obstacle-free flight is particularly challenging when a payload is suspended beneath
the airframe. This paper introduces a Safety Enhanced Passivity-Based Nonlinear MPC (SEP-NMPC) that
provides formal guarantees of stability and safety for a quadrotor transporting a slung payload
through cluttered environments. Stability is enforced by embedding a strict passivity inequality,
which is derived from a shaped energy storage function with adaptive damping, directly into the
NMPC. This formulation dissipates excess energy and ensures asymptotic convergence despite payload
swings. Safety is guaranteed through high-order control barrier functions (HOCBFs) that render
user-defined clearance sets forward-invariant, obliging both the quadrotor and the swinging payload
to maintain separation while interacting with static and dynamic obstacles. The optimization remains
quadratic-program compatible and is solved online at each sampling time without gain scheduling or
heuristic switching. Extensive simulations and real-world experiments confirm stable payload
transport, collision-free trajectories, and real-time feasibility across all tested scenarios. The
SEP-NMPC framework therefore unifies passivity-based closed-loop stability with HOCBF-based safety
guarantees for UAV slung-payload transportation.

## Key concepts

- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0866 - SEP-NMPC - Safety Enhanced Passivity-Based Nonlinear Model Predictive Control for a UAV Slung Payload System]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Seyedreza Rezaei, Junjie Kang, Amaldev Haridevan, Jinjun Shan

