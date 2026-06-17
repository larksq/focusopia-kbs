---
doc_type: source
venue: ICRA 2026
paper_index: 295
---

# 0295. Judo: A User-Friendly Open-Source Package for Sampling-Based Model Predictive Control

## Provenance

- arXiv: http://arxiv.org/abs/2506.17184v1
- PDF: https://arxiv.org/pdf/2506.17184v1
- Authors: Albert H. Li, Brandon Hung, Aaron D. Ames, Jiuguang Wang, Simon Le Cleac'h, Preston Culbertson
- Local PDF: not downloaded

## Linked summary

- [[summaries/0295 - Judo - A User-Friendly Open-Source Package for Sampling-Based Model Predictive Control]]

## Concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/control-robotic|Control Robotic]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Recent advancements in parallel simulation and successful robotic applications are spurring a
resurgence in sampling-based model predictive control. To build on this progress, however, the
robotics community needs common tooling for prototyping, evaluating, and deploying sampling-based
controllers. We introduce Judo, a software package designed to address this need. To facilitate
rapid prototyping and evaluation, Judo provides robust implementations of common sampling-based MPC
algorithms and standardized benchmark tasks. It further emphasizes usability with simple but
extensible interfaces for controller and task definitions, asynchronous execution for
straightforward simulation-to-hardware transfer, and a highly customizable interactive GUI for
tuning controllers interactively. While written in Python, the software leverages MuJoCo as its
physics backend to achieve real-time performance, which we validate across both consumer and
server-grade hardware. Code at https://github.com/bdaiinstitute/judo.

