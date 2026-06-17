---
doc_type: source
venue: ICRA 2026
paper_index: 22
---

# 0022. TopAY: Efficient Trajectory Planning for Differential Drive Mobile Manipulators Via Topological Paths Search and Arc Length-Yaw Parameterization

## Provenance

- arXiv: http://arxiv.org/abs/2507.02761v2
- PDF: https://arxiv.org/pdf/2507.02761v2
- Authors: Long Xu, Choilam Wong, Mengke Zhang, Junxiao Lin, Jialiang Hou, Fei Gao
- Local PDF: not downloaded

## Linked summary

- [[summaries/0022 - TopAY - Efficient Trajectory Planning for Differential Drive Mobile Manipulators Via Topological Paths Search and Arc Length-Yaw Parameteriz]]

## Concepts

- [[concepts/high-dimensional|High Dimensional]]
- [[concepts/mobile-robot|Mobile Robot]]
- [[concepts/planning-that|Planning That]]
- [[concepts/trajectory-planning|Trajectory Planning]]

## Abstract

Differential drive mobile manipulators combine the mobility of wheeled bases with the manipulation
capability of multi-joint arms, enabling versatile applications but posing considerable challenges
for trajectory planning due to their high-dimensional state space and nonholonomic constraints. This
paper introduces TopAY, an optimization-based planning framework designed for efficient and safe
trajectory generation for differential drive mobile manipulators. The framework employs a
hierarchical initial value acquisition strategy, including topological paths search for the base and
parallel sampling for the manipulator. A polynomial trajectory representation with arc length-yaw
parameterization is also proposed to reduce optimization complexity while preserving dynamic
feasibility. Extensive simulation and real-world experiments validate that TopAY achieves higher
planning efficiency and success rates than state-of-the-art method in dense and complex scenarios.
The source code is released at https://github.com/TopAY-Planner/TopAY .

