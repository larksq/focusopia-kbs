---
doc_type: source
venue: ICRA 2026
paper_index: 15
---

# 0015. Learning to Design Soft Hands Using Reward Models

## Provenance

- arXiv: http://arxiv.org/abs/2510.17086v1
- PDF: https://arxiv.org/pdf/2510.17086v1
- Authors: Xueqian Bai, Nicklas Hansen, Adabhav Singh, Michael T. Tolley, Yan Duan, Pieter Abbeel, Xiaolong Wang, Sha Yi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0015 - Learning to Design Soft Hands Using Reward Models]]

## Concepts

- [[concepts/environments-however|Environments However]]
- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/remains-challenging|Remains Challenging]]
- [[concepts/robotic-hands|Robotic Hands]]

## Abstract

Soft robotic hands promise to provide compliant and safe interaction with objects and environments.
However, designing soft hands to be both compliant and functional across diverse use cases remains
challenging. Although co-design of hardware and control better couples morphology to behavior, the
resulting search space is high-dimensional, and even simulation-based evaluation is computationally
expensive. In this paper, we propose a Cross-Entropy Method with Reward Model (CEM-RM) framework
that efficiently optimizes tendon-driven soft robotic hands based on teleoperation control policy,
reducing design evaluations by more than half compared to pure optimization while learning a
distribution of optimized hand designs from pre-collected teleoperation data. We derive a design
space for a soft robotic hand composed of flexural soft fingers and implement parallelized training
in simulation. The optimized hands are then 3D-printed and deployed in the real world using both
teleoperation data and real-time teleoperation. Experiments in both simulation and hardware
demonstrate that our optimized design significantly outperforms baseline hands in grasping success
rates across a diverse set of challenging objects.

