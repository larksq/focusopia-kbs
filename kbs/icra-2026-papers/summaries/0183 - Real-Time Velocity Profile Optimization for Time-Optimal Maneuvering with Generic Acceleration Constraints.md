---
doc_type: short
full_text: sources/0183 - Real-Time Velocity Profile Optimization for Time-Optimal Maneuvering with Generic Acceleration Constraints.md
---

# 0183. Real-Time Velocity Profile Optimization for Time-Optimal Maneuvering with Generic Acceleration Constraints

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Real-Time Velocity Profile Optimization for Time-Optimal Maneuvering with Generic Acceleration Constraints
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.26428v2
- PDF: https://arxiv.org/pdf/2509.26428v2

## Abstract-backed summary

The computation of time-optimal velocity profiles along prescribed paths, subject to generic
acceleration constraints, is a crucial problem in robot trajectory planning, with particular
relevance to autonomous racing. However, the existing methods either support arbitrary acceleration
constraints at high computational cost or use conservative box constraints for computational
efficiency. We propose FBGA, a new \underline{F}orward-\underline{B}ackward algorithm with
\underline{G}eneric \underline{A}cceleration constraints, which achieves both high accuracy and low
computation time. FBGA operates forward and backward passes to maximize the velocity profile in
short, discretized path segments, while satisfying user-defined performance limits. Tested on five
racetracks and two vehicle classes, FBGA handles complex, non-convex acceleration constraints with
custom formulations. Its maneuvers and lap times closely match optimal control baselines (within
$0.11\%$-$0.36\%$), while being up to three orders of magnitude faster. FBGA maintains high accuracy
even with coarse discretization, making it well-suited for online multi-query trajectory planning.
Our open-source \texttt{C++} implementation is available at:
https://anonymous.4open.science/r/FB_public_RAL.

## Key concepts

- [[concepts/time-consuming|Time Consuming]]
- [[concepts/time-control|Time Control]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Source note

- [[sources/0183 - Real-Time Velocity Profile Optimization for Time-Optimal Maneuvering with Generic Acceleration Constraints]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Mattia Piazza, Mattia Piccinini, Sebastiano Taddei, Francesco Biral, Enrico Bertolazzi

