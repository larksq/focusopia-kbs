---
doc_type: short
full_text: sources/0052 - GRATE - A Graph Transformer-Based Deep Reinforcement Learning Approach for Time-Efficient Autonomous Robot Exploration.md
---

# 0052. GRATE: A Graph Transformer-Based Deep Reinforcement Learning Approach for Time-Efficient Autonomous Robot Exploration

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** GRATE: A Graph Transformer-Based Deep Reinforcement Learning Approach for Time-Efficient Autonomous Robot Exploration
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.12863v1
- PDF: https://arxiv.org/pdf/2509.12863v1

## Abstract-backed summary

Autonomous robot exploration (ARE) is the process of a robot autonomously navigating and mapping an
unknown environment. Recent Reinforcement Learning (RL)-based approaches typically formulate ARE as
a sequential decision-making problem defined on a collision-free informative graph. However, these
methods often demonstrate limited reasoning ability over graph-structured data. Moreover, due to the
insufficient consideration of robot motion, the resulting RL policies are generally optimized to
minimize travel distance, while neglecting time efficiency. To overcome these limitations, we
propose GRATE, a Deep Reinforcement Learning (DRL)-based approach that leverages a Graph Transformer
to effectively capture both local structure patterns and global contextual dependencies of the
informative graph, thereby enhancing the model's reasoning capability across the entire environment.
In addition, we deploy a Kalman filter to smooth the waypoint outputs, ensuring that the resulting
path is kinodynamically feasible for the robot to follow. Experimental results demonstrate that our
method exhibits better exploration efficiency (up to 21.5% in distance and 21.3% in time to complete
exploration) than state-of-the-art conventional and learning-based baselines in various simulation
benchmarks. We also validate our planner in real-world scenarios.

## Key concepts

- [[concepts/approaches-typically|Approaches Typically]]
- [[concepts/collision-free|Collision Free]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/robot-policies|Robot Policies]]

## Source note

- [[sources/0052 - GRATE - A Graph Transformer-Based Deep Reinforcement Learning Approach for Time-Efficient Autonomous Robot Exploration]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Haozhan Ni, Jingsong Liang, Chenyu He, Yuhong Cao, Guillaume Sartoretti

