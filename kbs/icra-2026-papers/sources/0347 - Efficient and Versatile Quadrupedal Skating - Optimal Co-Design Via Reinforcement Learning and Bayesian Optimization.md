---
doc_type: source
venue: ICRA 2026
paper_index: 347
---

# 0347. Efficient and Versatile Quadrupedal Skating: Optimal Co-Design Via Reinforcement Learning and Bayesian Optimization

## Provenance

- arXiv: http://arxiv.org/abs/2603.18408v1
- PDF: https://arxiv.org/pdf/2603.18408v1
- Authors: Hanwen Wang, Zhenlong Fang, Josiah Hanna, Xiaobin Xiong
- Local PDF: not downloaded

## Linked summary

- [[summaries/0347 - Efficient and Versatile Quadrupedal Skating - Optimal Co-Design Via Reinforcement Learning and Bayesian Optimization]]

## Concepts

- [[concepts/advances-reinforcement|Advances Reinforcement]]
- [[concepts/deep-reinforcement|Deep Reinforcement]]

## Abstract

In this paper, we present a hardware-control co-design approach that enables efficient and versatile
roller skating on quadrupedal robots equipped with passive wheels. Passive-wheel skating reduces leg
inertia and improves energy efficiency, particularly at high speeds. However, the absence of direct
wheel actuation tightly couples mechanical design and control. To unlock the full potential of this
modality, we formulate a bilevel optimization framework: an upper-level Bayesian Optimization
searches the mechanical design space, while a lower-level Reinforcement Learning trains a motor
control policy for each candidate design. The resulting design-policy pairs not only outperform
human-engineered baselines, but also exhibit versatile behaviors such as hockey stop (rapid braking
by turning sideways to maximize friction) and self-aligning motion (automatic reorientation to
improve energy efficiency in the direction of travel), offering the first system-level study of
dynamic skating motion on quadrupedal robots.

