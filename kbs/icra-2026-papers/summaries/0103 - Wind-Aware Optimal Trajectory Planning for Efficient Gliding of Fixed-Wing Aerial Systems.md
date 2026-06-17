---
doc_type: short
full_text: sources/0103 - Wind-Aware Optimal Trajectory Planning for Efficient Gliding of Fixed-Wing Aerial Systems.md
---

# 0103. Wind-Aware Optimal Trajectory Planning for Efficient Gliding of Fixed-Wing Aerial Systems

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Wind-Aware Optimal Trajectory Planning for Efficient Gliding of Fixed-Wing Aerial Systems
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2605.15619v1
- PDF: https://arxiv.org/pdf/2605.15619v1

## Abstract-backed summary

Gliding offers small fixed-wing UAVs extended endurance and silent operation but requires accurate
energy management, especially under wind disturbances and obstacle constraints. Traditional Total
Energy Control Systems based controllers regulate the trade between potential and kinetic energy
reactively, often requiring fine-tuning and trim-conditions knowledge. In this work, we shift the
regulation to the planning level and present a nonlinear, multi-cost trajectory planner for small
UAV gliders. The method generates $\mathcal{C}^3$ continuous trajectories based on Bernstein
polynomials, mapped into control commands through differential flatness, and re-planned online to
match experimentally derived sink polar curves. A simulated netto variometer is integrated into the
optimization to estimate air mass motion, constraining the glide to energy-balanced states.
Consecutive gliding trajectories are linked by cruising segments computed through trajectories
initialized on Dubins path-based waypoints, enabling hybrid missions that combine powered and
unpowered flight. The approach is validated in CFD simulations and real-world experiments with a
fixed-wing platform, showing reliable stabilization of sink rate, airspeed, and glide ratio under
wind gusts and in presence of obstacles.

## Key concepts

- [[concepts/aerial-vehicles-uavs|Aerial Vehicles Uavs]]
- [[concepts/aware-control|Aware Control]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0103 - Wind-Aware Optimal Trajectory Planning for Efficient Gliding of Fixed-Wing Aerial Systems]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Luca Morando, Nishanth Bobbili, Giuseppe Loianno

