---
doc_type: short
full_text: sources/0230 - Autonomous Block Assembly for Boom Cranes with Passive Joint Dynamics - Integrated Vision MPC Control.md
---

# 0230. Autonomous Block Assembly for Boom Cranes with Passive Joint Dynamics: Integrated Vision MPC Control

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Autonomous Block Assembly for Boom Cranes with Passive Joint Dynamics: Integrated Vision MPC Control
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2603.00103v1
- PDF: https://arxiv.org/pdf/2603.00103v1

## Abstract-backed summary

This paper presents an autonomous control framework for articulated boom cranes performing
prefabricated block assembly in construction environments. The key challenge addressed is precise
placement control under passive joint dynamics that cause pendulum-like sway, complicating the
accurate positioning of building components. Our integrated approach combines real-time vision-based
pose estimation of building blocks, collision-aware B-spline path planning, and nonlinear model
predictive control (NMPC) to achieve autonomous pickup, placement, and obstacle-avoidance assembly
operations. The framework is validated on a laboratory-scale testbed that emulates crane kinematics
and passive dynamics while enabling rapid experimentation. The collision-aware planner generates
feasible B-spline references in real-time on CPU hardware with anytime performance, while the NMPC
controller actively suppresses passive joint sway and tracks the planned trajectory under continuous
vision feedback. Experimental results demonstrate autonomous block stacking and obstacle-avoidance
assembly, with sway damping reducing settling times by more than an order of magnitude compared to
uncontrolled passive dynamics, confirming the real-time feasibility of the integrated approach for
construction automation.

## Key concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Source note

- [[sources/0230 - Autonomous Block Assembly for Boom Cranes with Passive Joint Dynamics - Integrated Vision MPC Control]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Gerald Ebmer, Minh Nhat Vu, Tobias Glück, Wolfgang Kemmetmüller

