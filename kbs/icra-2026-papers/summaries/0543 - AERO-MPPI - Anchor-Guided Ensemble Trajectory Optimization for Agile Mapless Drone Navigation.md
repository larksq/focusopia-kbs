---
doc_type: short
full_text: sources/0543 - AERO-MPPI - Anchor-Guided Ensemble Trajectory Optimization for Agile Mapless Drone Navigation.md
---

# 0543. AERO-MPPI: Anchor-Guided Ensemble Trajectory Optimization for Agile Mapless Drone Navigation

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** AERO-MPPI: Anchor-Guided Ensemble Trajectory Optimization for Agile Mapless Drone Navigation
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.17340v2
- PDF: https://arxiv.org/pdf/2509.17340v2

## Abstract-backed summary

Agile mapless navigation in cluttered 3D environments poses significant challenges for autonomous
drones. Conventional mapping-planning-control pipelines incur high computational cost and propagate
estimation errors. We present AERO-MPPI, a fully GPU-accelerated framework that unifies perception
and planning through an anchor-guided ensemble of Model Predictive Path Integral (MPPI) optimizers.
Specifically, we design a multi-resolution LiDAR point-cloud representation that rapidly extracts
spatially distributed "anchors" as look-ahead intermediate endpoints, from which we construct
polynomial trajectory guides to explore distinct homotopy path classes. At each planning step, we
run multiple MPPI instances in parallel and evaluate them with a two-stage multi-objective cost that
balances collision avoidance and goal reaching. Implemented entirely with NVIDIA Warp GPU kernels,
AERO-MPPI achieves real-time onboard operation and mitigates the local-minima failures of
single-MPPI approaches. Extensive simulations in forests, verticals, and inclines demonstrate
sustained reliable flight above 7 m/s, with success rates above 80% and smoother trajectories
compared to state-of-the-art baselines. Real-world experiments on a LiDAR-equipped quadrotor with
NVIDIA Jetson Orin NX 16G confirm that AERO-MPPI runs in real time onboard and consistently achieves
safe, agile, and robust flight in complex cluttered environments. Code is available at
https://github.com/XinChen-stars/AERO_MPPI.

## Key concepts

- [[concepts/autonomous-navigation|Autonomous Navigation]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/navigation-complex|Navigation Complex]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0543 - AERO-MPPI - Anchor-Guided Ensemble Trajectory Optimization for Agile Mapless Drone Navigation]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Xin Chen, Rui Huang, Longbin Tang, Lin Zhao

