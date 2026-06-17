---
doc_type: source
venue: ICRA 2026
paper_index: 1075
---

# 1075. An Analysis of Constraint-Based Multi-Agent Pathfinding Algorithms

## Provenance

- arXiv: http://arxiv.org/abs/2511.18604v1
- PDF: https://arxiv.org/pdf/2511.18604v1
- Authors: Hannah Lee, James D. Motes, Marco Morales, Nancy M. Amato
- Local PDF: not downloaded

## Linked summary

- [[summaries/1075 - An Analysis of Constraint-Based Multi-Agent Pathfinding Algorithms]]

## Concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Abstract

This study informs the design of future multi-agent pathfinding (MAPF) and multi-robot motion
planning (MRMP) algorithms by guiding choices based on constraint classification for
constraint-based search algorithms. We categorize constraints as conservative or aggressive and
provide insights into their search behavior, focusing specifically on vanilla Conflict-Based Search
(CBS) and Conflict-Based Search with Priorities (CBSw/P). Under a hybrid grid-roadmap representation
with varying resolution, we observe that aggressive (priority constraint) formulations tend to solve
more instances as agent count or resolution increases, whereas conservative (motion constraint)
formulations yield stronger solution quality when both succeed. Findings are synthesized in a
decision flowchart, aiding users in selecting suitable constraints. Recommendations extend to
Multi-Robot Motion Planning (MRMP), emphasizing the importance of considering topological features
alongside problem, solution, and representation features. A comprehensive exploration of the study,
including raw data and map performance, is available in our public GitHub Repository:
https://GitHub.com/hannahjmlee/constraint-mapf-analysis

