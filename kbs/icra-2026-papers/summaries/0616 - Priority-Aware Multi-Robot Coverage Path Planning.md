---
doc_type: short
full_text: sources/0616 - Priority-Aware Multi-Robot Coverage Path Planning.md
---

# 0616. Priority-Aware Multi-Robot Coverage Path Planning

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Priority-Aware Multi-Robot Coverage Path Planning
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2601.00580v1
- PDF: https://arxiv.org/pdf/2601.00580v1

## Abstract-backed summary

Multi-robot systems are widely used for coverage tasks that require efficient coordination across
large environments. In Multi-Robot Coverage Path Planning (MCPP), the objective is typically to
minimize the makespan by generating non-overlapping paths for full-area coverage. However, most
existing methods assume uniform importance across regions, limiting their effectiveness in scenarios
where some zones require faster attention. We introduce the Priority-Aware MCPP (PA-MCPP) problem,
where a subset of the environment is designated as prioritized zones with associated weights. The
goal is to minimize, in lexicographic order, the total priority-weighted latency of zone coverage
and the overall makespan. To address this, we propose a scalable two-phase framework combining (1)
greedy zone assignment with local search, spanning-tree-based path planning, and (2)
Steiner-tree-guided residual coverage. Experiments across diverse scenarios demonstrate that our
method significantly reduces priority-weighted latency compared to standard MCPP baselines, while
maintaining competitive makespan. Sensitivity analyses further show that the method scales well with
the number of robots and that zone coverage behavior can be effectively controlled by adjusting
priority weights.

## Key concepts

- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/path-planning|Path Planning]]
- [[concepts/robot-systems|Robot Systems]]

## Source note

- [[sources/0616 - Priority-Aware Multi-Robot Coverage Path Planning]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Kanghoon Lee, Hyeonjun Kim, Jiachen Li, Jinkyoo Park

