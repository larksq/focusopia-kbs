---
doc_type: source
venue: ICRA 2026
paper_index: 418
---

# 0418. OpenHEART: Opening Heterogeneous Articulated Objects with a Legged Manipulator

## Provenance

- arXiv: http://arxiv.org/abs/2603.05830v1
- PDF: https://arxiv.org/pdf/2603.05830v1
- Authors: Seonghyeon Lim, Hyeonwoo Lee, Seunghyun Lee, I Made Aswin Nahrendra, Hyun Myung
- Local PDF: not downloaded

## Linked summary

- [[summaries/0418 - OpenHEART - Opening Heterogeneous Articulated Objects with a Legged Manipulator]]

## Concepts

- [[concepts/approaches-often|Approaches Often]]
- [[concepts/complex-dynamics|Complex Dynamics]]
- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/often-rely|Often Rely]]

## Abstract

Legged manipulators offer high mobility and versatile manipulation. However, robust interaction with
heterogeneous articulated objects, such as doors, drawers, and cabinets, remains challenging because
of the diverse articulation types of the objects and the complex dynamics of the legged robot.
Existing reinforcement learning (RL)-based approaches often rely on high-dimensional sensory inputs,
leading to sample inefficiency. In this paper, we propose a robust and sample-efficient framework
for opening heterogeneous articulated objects with a legged manipulator. In particular, we propose
Sampling-based Abstracted Feature Extraction (SAFE), which encodes handle and panel geometry into a
compact low-dimensional representation, improving cross-domain generalization. Additionally,
Articulation Information Estimator (ArtIEst) is introduced to adaptively mix proprioception with
exteroception to estimate opening direction and range of motion for each object. The proposed
framework was deployed to manipulate various heterogeneous articulated objects in simulation and
real-world robot systems. Videos can be found on the project website:
https://openheart-icra.github.io/OpenHEART/

