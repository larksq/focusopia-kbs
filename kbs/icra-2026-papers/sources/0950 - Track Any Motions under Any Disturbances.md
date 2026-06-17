---
doc_type: source
venue: ICRA 2026
paper_index: 950
---

# 0950. Track Any Motions under Any Disturbances

## Provenance

- arXiv: http://arxiv.org/abs/2509.13833v3
- PDF: https://arxiv.org/pdf/2509.13833v3
- Authors: Zhikai Zhang, Jun Guo, Chao Chen, Jilong Wang, Chenghuai Lin, Yunrui Lian, Han Xue, Zhenrong Wang, Maoqi Liu, Jiangran Lyu, Huaping Liu, He Wang, Li Yi
- Local PDF: not downloaded

## Linked summary

- [[summaries/0950 - Track Any Motions under Any Disturbances]]

## Concepts

- [[concepts/contact-rich|Contact Rich]]
- [[concepts/highly-dynamic|Highly Dynamic]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

A foundational humanoid motion tracker is expected to be able to track diverse, highly dynamic, and
contact-rich motions. More importantly, it needs to operate stably in real-world scenarios against
various dynamics disturbances, including terrains, external forces, and physical property changes
for general practical use. To achieve this goal, we propose Any2Track (Track Any motions under Any
disturbances), a two-stage RL framework to track various motions under multiple disturbances in the
real world. Any2Track reformulates dynamics adaptability as an additional capability on top of basic
action execution and consists of two key components: AnyTracker and AnyAdapter. AnyTracker is a
general motion tracker with a series of careful designs to track various motions within a single
policy. AnyAdapter is a history-informed adaptation module that endows the tracker with online
dynamics adaptability to overcome the sim2real gap and multiple real-world disturbances. We deploy
Any2Track on Unitree G1 hardware and achieve a successful sim2real transfer in a zero-shot manner.
Any2Track performs exceptionally well in tracking various motions under multiple real-world
disturbances.

