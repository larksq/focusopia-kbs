---
doc_type: source
venue: ICRA 2026
paper_index: 365
---

# 0365. 3D Dynamics-Aware Manipulation: Endowing Manipulation Policies with 3D Foresight

## Provenance

- arXiv: http://arxiv.org/abs/2502.10028v4
- PDF: https://arxiv.org/pdf/2502.10028v4
- Authors: Yuxin He, Ruihao Zhang, Xianzu Wu, Zhiyuan Zhang, Cheng Ding, Qiang Nie
- Local PDF: not downloaded

## Linked summary

- [[summaries/0365 - 3D Dynamics-Aware Manipulation - Endowing Manipulation Policies with 3D Foresight]]

## Concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/aware-policy|Aware Policy]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-policies|Manipulation Policies]]

## Abstract

The incorporation of world modeling into manipulation policy learning has pushed the boundary of
manipulation performance. However, existing efforts simply model the 2D visual dynamics, which is
insufficient for robust manipulation when target tasks involve prominent depth-wise movement. To
address this, we present a 3D dynamics-aware manipulation framework that seamlessly integrates 3D
world modeling and policy learning. Three self-supervised learning tasks (current depth estimation,
future RGB-D prediction, 3D flow prediction) are introduced within our framework, which complement
each other and endow the policy model with 3D foresight. Extensive experiments on simulation and the
real world show that 3D foresight can greatly boost the performance of manipulation policies without
sacrificing inference speed. Code is available at https://github.com/Stardust-hyx/3D-Foresight.

