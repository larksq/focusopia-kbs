---
doc_type: source
venue: ICRA 2026
paper_index: 621
---

# 0621. MoRe-ERL: Learning Motion Residuals Using Episodic Reinforcement Learning

## Provenance

- arXiv: http://arxiv.org/abs/2508.01409v2
- PDF: https://arxiv.org/pdf/2508.01409v2
- Authors: Xi Huang, Hongyi Zhou, Ge Li, Yucheng Tang, Weiran Liao, Björn Hein, Tamim Asfour, Rudolf Lioutikov
- Local PDF: not downloaded

## Linked summary

- [[summaries/0621 - MoRe-ERL - Learning Motion Residuals Using Episodic Reinforcement Learning]]

## Concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/aware-motion|Aware Motion]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]
- [[concepts/that-combines|That Combines]]

## Abstract

We propose MoRe-ERL, a framework that combines Episodic Reinforcement Learning (ERL) and residual
learning, which refines preplanned reference trajectories into safe, feasible, and efficient
task-specific trajectories. This framework is general enough to incorporate into arbitrary ERL
methods and motion generators seamlessly. MoRe-ERL identifies trajectory segments requiring
modification while preserving critical task-related maneuvers. Then it generates smooth residual
adjustments using B-Spline-based movement primitives to ensure adaptability to dynamic task contexts
and smoothness in trajectory refinement. Experimental results demonstrate that residual learning
significantly outperforms training from scratch using ERL methods, achieving superior sample
efficiency and task performance. Hardware evaluations further validate the framework, showing that
policies trained in simulation can be directly deployed in real-world systems, exhibiting a minimal
sim-to-real gap.

