---
doc_type: source
venue: ICRA 2026
paper_index: 38
---

# 0038. A Multimodal Stochastic Planning Approach for Navigation and Multi-Robot Coordination

## Provenance

- arXiv: http://arxiv.org/abs/2509.19168v1
- PDF: https://arxiv.org/pdf/2509.19168v1
- Authors: Mark Gonzales, Ethan Oh, Joseph Moore
- Local PDF: not downloaded

## Linked summary

- [[summaries/0038 - A Multimodal Stochastic Planning Approach for Navigation and Multi-Robot Coordination]]

## Concepts

- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/planning-that|Planning That]]
- [[concepts/robot-navigation|Robot Navigation]]

## Abstract

In this paper, we present a receding-horizon, sampling-based planner capable of reasoning over
multimodal policy distributions. By using the cross-entropy method to optimize a multimodal policy
under a common cost function, our approach increases robustness against local minima and promotes
effective exploration of the solution space. We show that our approach naturally extends to
multi-robot collision-free planning, enables agents to share diverse candidate policies to avoid
deadlocks, and allows teams to minimize a global objective without incurring the computational
complexity of centralized optimization. Numerical simulations demonstrate that employing multiple
modes significantly improves success rates in trap environments and in multi-robot collision
avoidance. Hardware experiments further validate the approach's real-time feasibility and practical
performance.

