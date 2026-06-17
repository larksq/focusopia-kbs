---
doc_type: source
venue: ICRA 2026
paper_index: 256
---

# 0256. Dream2Flow: Bridging Video Generation and Open-World Manipulation with 3D Object Flow

## Provenance

- arXiv: http://arxiv.org/abs/2512.24766v1
- PDF: https://arxiv.org/pdf/2512.24766v1
- Authors: Karthik Dharmarajan, Wenlong Huang, Jiajun Wu, Li Fei-Fei, Ruohan Zhang
- Local PDF: not downloaded

## Linked summary

- [[summaries/0256 - Dream2Flow - Bridging Video Generation and Open-World Manipulation with 3D Object Flow]]

## Concepts

- [[concepts/embodiment-gap|Embodiment Gap]]
- [[concepts/low-level|Low Level]]
- [[concepts/open-world|Open World]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Generative video modeling has emerged as a compelling tool to zero-shot reason about plausible
physical interactions for open-world manipulation. Yet, it remains a challenge to translate such
human-led motions into the low-level actions demanded by robotic systems. We observe that given an
initial image and task instruction, these models excel at synthesizing sensible object motions.
Thus, we introduce Dream2Flow, a framework that bridges video generation and robotic control through
3D object flow as an intermediate representation. Our method reconstructs 3D object motions from
generated videos and formulates manipulation as object trajectory tracking. By separating the state
changes from the actuators that realize those changes, Dream2Flow overcomes the embodiment gap and
enables zero-shot guidance from pre-trained video models to manipulate objects of diverse
categories-including rigid, articulated, deformable, and granular. Through trajectory optimization
or reinforcement learning, Dream2Flow converts reconstructed 3D object flow into executable
low-level commands without task-specific demonstrations. Simulation and real-world experiments
highlight 3D object flow as a general and scalable interface for adapting video generation models to
open-world robotic manipulation. Videos and visualizations are available at
https://dream2flow.github.io/.

