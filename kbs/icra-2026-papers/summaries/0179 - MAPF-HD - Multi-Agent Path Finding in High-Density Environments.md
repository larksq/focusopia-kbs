---
doc_type: short
full_text: sources/0179 - MAPF-HD - Multi-Agent Path Finding in High-Density Environments.md
---

# 0179. MAPF-HD: Multi-Agent Path Finding in High-Density Environments

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** MAPF-HD: Multi-Agent Path Finding in High-Density Environments
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2509.06374v2
- PDF: https://arxiv.org/pdf/2509.06374v2

## Abstract-backed summary

Multi-agent path finding (MAPF) involves planning efficient paths for multiple agents to move
simultaneously while avoiding collisions. In typical warehouse environments, agents are often
sparsely distributed along aisles; however, increasing the agent density can improve space
efficiency. When the agent density is high, it becomes necessary to optimize the paths not only for
goal-assigned agents but also for those obstructing them. This study proposes a novel MAPF framework
for high-density environments (MAPF-HD). Several studies have explored MAPF in similar settings
using integer linear programming (ILP). However, ILP-based methods require substantial computation
time to optimize all agent paths simultaneously. Even in small grid-based environments with fewer
than $100$ cells, these computations can take tens to hundreds of seconds. Such high computational
costs render these methods impractical for large-scale applications such as automated warehouses and
valet parking. To address these limitations, we introduce the phased null-agent swapping (PHANS)
method. PHANS employs a heuristic approach to incrementally swap positions between agents and empty
vertices. This method solves the MAPF-HD problem within a few seconds, even in large environments
containing more than $700$ cells. The proposed method has the potential to improve efficiency in
various real-world applications such as warehouse logistics, traffic management, and crowd control.
The implementation is available at https://github.com/ToyotaCRDL/MAPF-in-High-Density-Envs.

## Key concepts

- [[concepts/environments-however|Environments However]]
- [[concepts/environments-such|Environments Such]]
- [[concepts/multi-agent|Multi Agent]]
- [[concepts/path-planning|Path Planning]]

## Source note

- [[sources/0179 - MAPF-HD - Multi-Agent Path Finding in High-Density Environments]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hiroya Makino, Seigo Ito

