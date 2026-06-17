---
doc_type: source
venue: ICRA 2026
paper_index: 1180
---

# 1180. Precise and Efficient Collision Prediction under Uncertainty in Autonomous Driving

## Provenance

- arXiv: http://arxiv.org/abs/2510.05729v1
- PDF: https://arxiv.org/pdf/2510.05729v1
- Authors: Marc Kaufeld, Johannes Betz
- Local PDF: not downloaded

## Linked summary

- [[summaries/1180 - Precise and Efficient Collision Prediction under Uncertainty in Autonomous Driving]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/autonomous-driving-systems|Autonomous Driving Systems]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Abstract

This research introduces two efficient methods to estimate the collision risk of planned
trajectories in autonomous driving under uncertain driving conditions. Deterministic collision
checks of planned trajectories are often inaccurate or overly conservative, as noisy perception,
localization errors, and uncertain predictions of other traffic participants introduce significant
uncertainty into the planning process. This paper presents two semi-analytic methods to compute the
collision probability of planned trajectories with arbitrary convex obstacles. The first approach
evaluates the probability of spatial overlap between an autonomous vehicle and surrounding
obstacles, while the second estimates the collision probability based on stochastic boundary
crossings. Both formulations incorporate full state uncertainties, including position, orientation,
and velocity, and achieve high accuracy at computational costs suitable for real-time planning.
Simulation studies verify that the proposed methods closely match Monte Carlo results while
providing significant runtime advantages, enabling their use in risk-aware trajectory planning. The
collision estimation methods are available as open-source software:
https://github.com/TUM-AVS/Collision-Probability-Estimation

