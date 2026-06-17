---
doc_type: source
venue: ICRA 2026
paper_index: 789
---

# 0789. Assigning Multi-Robot Tasks to Multitasking Robots

## Provenance

- arXiv: http://arxiv.org/abs/2506.15032v2
- PDF: https://arxiv.org/pdf/2506.15032v2
- Authors: Winston Smith, Yu Zhang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0789 - Assigning Multi-Robot Tasks to Multitasking Robots]]

## Concepts

- [[concepts/complex-tasks|Complex Tasks]]
- [[concepts/multi-robot|Multi Robot]]
- [[concepts/multi-robot-systems|Multi Robot Systems]]
- [[concepts/robot-interaction|Robot Interaction]]

## Abstract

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

