---
doc_type: short
full_text: sources/0549 - Simulated Annealing for Multi-Robot Ergodic Information Acquisition Using Graph-Based Discretization.md
---

# 0549. Simulated Annealing for Multi-Robot Ergodic Information Acquisition Using Graph-Based Discretization

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Simulated Annealing for Multi-Robot Ergodic Information Acquisition Using Graph-Based Discretization
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.23214v2
- PDF: https://arxiv.org/pdf/2509.23214v2

## Abstract-backed summary

One of the goals of active information acquisition using multi-robot teams is to keep the relative
uncertainty in each region at the same level to maintain identical acquisition quality (e.g.,
consistent target detection) in all the regions. To achieve this goal, ergodic coverage can be used
to assign the number of samples according to the quality of observation, i.e., sampling noise
levels. However, the noise levels are unknown to the robots. Although this noise can be estimated
from samples, the estimates are unreliable at first and can generate fluctuating values. The main
contribution of this paper is to use simulated annealing to generate the target sampling
distribution, starting from uniform and gradually shifting to an estimated optimal distribution, by
varying the coldness parameter of a Boltzmann distribution with the estimated sampling entropy as
energy. Simulation results show a substantial improvement of both transient and asymptotic entropy
compared to both uniform and direct-ergodic searches. Finally, a demonstration is performed with a
TurtleBot swarm system to validate the physical applicability of the algorithm.

## Key concepts

- [[concepts/aerial-robot|Aerial Robot]]
- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Source note

- [[sources/0549 - Simulated Annealing for Multi-Robot Ergodic Information Acquisition Using Graph-Based Discretization]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Benjamin Wong, Aaron Weber, Mohamed M. Safwat, Santosh Devasia, Ashis G. Banerjee

