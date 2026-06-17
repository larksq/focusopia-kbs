---
doc_type: short
full_text: sources/0789 - Assigning Multi-Robot Tasks to Multitasking Robots.md
---

# 0789. Assigning Multi-Robot Tasks to Multitasking Robots

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Assigning Multi-Robot Tasks to Multitasking Robots
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2506.15032v2
- PDF: https://arxiv.org/pdf/2506.15032v2

## Abstract-backed summary

One simplifying assumption in existing and well-performing task allocation methods is that the
robots are single-tasking: each robot operates on a single task at any given time. While this
assumption is harmless to make in some situations, it can be inefficient or even infeasible in
others. In this paper, we consider assigning multi-robot tasks to multitasking robots. The key
contribution is a novel task allocation framework that incorporates the consideration of physical
constraints introduced by multitasking. This is in contrast to the existing work where such
constraints are largely ignored. After formulating the problem, we propose a compilation to weighted
MAX-SAT, which allows us to leverage existing solvers for a solution. A more efficient greedy
heuristic is then introduced. For evaluation, we first compare our methods with a modern baseline
that is efficient for single-tasking robots to validate the benefits of multitasking in synthetic
domains. Then, using a site-clearing scenario in simulation, we further illustrate the complex task
interaction considered by the multitasking robots in our approach to demonstrate its performance.
Finally, we demonstrate a physical experiment to show how multitasking enabled by our approach can
benefit task efficiency in a realistic setting.

## Key concepts

- [[concepts/complex-tasks|Complex Tasks]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-interaction|Robot Interaction]]

## Source note

- [[sources/0789 - Assigning Multi-Robot Tasks to Multitasking Robots]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Winston Smith, Yu Zhang

