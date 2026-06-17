---
doc_type: short
full_text: sources/1122 - Conflict-Based Search As a Protocol - A Multi-Agent Motion Planning Protocol for Heterogeneous Agents, Solvers, and Independent Tasks.md
---

# 1122. Conflict-Based Search As a Protocol: A Multi-Agent Motion Planning Protocol for Heterogeneous Agents, Solvers, and Independent Tasks

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Conflict-Based Search As a Protocol: A Multi-Agent Motion Planning Protocol for Heterogeneous Agents, Solvers, and Independent Tasks
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2510.00425v2
- PDF: https://arxiv.org/pdf/2510.00425v2

## Abstract-backed summary

Imagine the future construction site, hospital, or office with dozens of robots bought from
different manufacturers. How can we enable these different robots to effectively move in a shared
environment, given that each robot may have its own independent motion planning system? This work
shows how we can get efficient collision-free movements between algorithmically heterogeneous agents
by using Conflict-Based Search (Sharon et al. 2015) as a protocol. At its core, the CBS Protocol
requires one specific single-agent motion planning API; finding a collision-free path that satisfies
certain space-time constraints. Given such an API, CBS uses a central planner to find collision-free
paths - independent of how the API is implemented. We demonstrate how this protocol enables
multi-agent motion planning for a heterogeneous team of agents completing independent tasks with a
variety of single-agent planners including: Heuristic Search (e.g., A*), Sampling Based Search
(e.g., RRT), Optimization (e.g., Direct Collocation), Diffusion, and Reinforcement Learning.

## Key concepts

- [[concepts/motion-planning|Motion Planning]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]

## Source note

- [[sources/1122 - Conflict-Based Search As a Protocol - A Multi-Agent Motion Planning Protocol for Heterogeneous Agents, Solvers, and Independent Tasks]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Rishi Veerapaneni, Alvin Tang, Haodong He, Sophia Zhao, Viraj Shah, Yidai Cen, Ziteng Ji, Gabriel Olin, Jon Arrizabalaga, Yorai Shaoul, Jiaoyang Li, Maxim Likhachev

