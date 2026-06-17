---
doc_type: source
venue: ICRA 2026
paper_index: 304
---

# 0304. Diffusing Trajectory Optimization Problems for Recovery During Multi-Finger Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2510.07030v1
- PDF: https://arxiv.org/pdf/2510.07030v1
- Authors: Abhinav Kumar, Fan Yang, Sergio Aguilera Marinovic, Soshi Iba, Rana Soltani Zarrin, Dmitry Berenson
- Local PDF: not downloaded

## Linked summary

- [[summaries/0304 - Diffusing Trajectory Optimization Problems for Recovery During Multi-Finger Manipulation]]

## Concepts

- [[concepts/contact-rich-manipulation|Contact Rich Manipulation]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-tasks|Manipulation Tasks]]
- [[concepts/manipulation-this|Manipulation This]]

## Abstract

Multi-fingered hands are emerging as powerful platforms for performing fine manipulation tasks,
including tool use. However, environmental perturbations or execution errors can impede task
performance, motivating the use of recovery behaviors that enable normal task execution to resume.
In this work, we take advantage of recent advances in diffusion models to construct a framework that
autonomously identifies when recovery is necessary and optimizes contact-rich trajectories to
recover. We use a diffusion model trained on the task to estimate when states are not conducive to
task execution, framed as an out-of-distribution detection problem. We then use diffusion sampling
to project these states in-distribution and use trajectory optimization to plan contact-rich
recovery trajectories. We also propose a novel diffusion-based approach that distills this process
to efficiently diffuse the full parameterization, including constraints, goal state, and
initialization, of the recovery trajectory optimization problem, saving time during online
execution. We compare our method to a reinforcement learning baseline and other methods that do not
explicitly plan contact interactions, including on a hardware screwdriver-turning task where we show
that recovering using our method improves task performance by 96% and that ours is the only method
evaluated that can attempt recovery without causing catastrophic task failure. Videos can be found
at https://dtourrecovery.github.io/.

