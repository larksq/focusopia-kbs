---
doc_type: short
full_text: sources/0056 - Multi-Agent Monte Carlo Tree Search for Makespan-Efficient Object Rearrangement in Cluttered Spaces.md
---

# 0056. Multi-Agent Monte Carlo Tree Search for Makespan-Efficient Object Rearrangement in Cluttered Spaces

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Multi-Agent Monte Carlo Tree Search for Makespan-Efficient Object Rearrangement in Cluttered Spaces
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.02411v1
- PDF: https://arxiv.org/pdf/2602.02411v1

## Abstract-backed summary

Object rearrangement planning in complex, cluttered environments is a common challenge in
warehouses, households, and rescue sites. Prior studies largely address monotone instances, whereas
real-world tasks are often non-monotone-objects block one another and must be temporarily relocated
to intermediate positions before reaching their final goals. In such settings, effective multi-agent
collaboration can substantially reduce the time required to complete tasks. This paper introduces
Centralized, Asynchronous, Multi-agent Monte Carlo Tree Search (CAM-MCTS), a novel framework for
general-purpose makespan-efficient object rearrangement planning in challenging environments.
CAM-MCTS combines centralized task assignment-where agents remain aware of each other's intended
actions to facilitate globally optimized planning-with an asynchronous task execution strategy that
enables agents to take on new tasks at appropriate time steps, rather than waiting for others,
guided by a one-step look-ahead cost estimate. This design minimizes idle time, prevents unnecessary
synchronization delays, and enhances overall system efficiency. We evaluate CAM-MCTS across a
diverse set of monotone and non-monotone tasks in cluttered environments, demonstrating consistent
reductions in makespan compared to strong baselines. Finally, we validate our approach on a
real-world multi-agent system under different configurations, further confirming its effectiveness
and robustness.

## Key concepts

- [[concepts/autonomous-multi|Autonomous Multi]]
- [[concepts/cluttered-environments|Cluttered Environments]]
- [[concepts/confined-spaces|Confined Spaces]]
- [[concepts/multi-agent|Multi Agent]]

## Source note

- [[sources/0056 - Multi-Agent Monte Carlo Tree Search for Makespan-Efficient Object Rearrangement in Cluttered Spaces]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Hanwen Ren, Junyong Kim, Aathman Tharmasanthiran, Ahmed H. Qureshi

