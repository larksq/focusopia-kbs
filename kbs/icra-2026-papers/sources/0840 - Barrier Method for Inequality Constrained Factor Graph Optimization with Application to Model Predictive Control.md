---
doc_type: source
venue: ICRA 2026
paper_index: 840
---

# 0840. Barrier Method for Inequality Constrained Factor Graph Optimization with Application to Model Predictive Control

## Provenance

- arXiv: http://arxiv.org/abs/2506.14341v1
- PDF: https://arxiv.org/pdf/2506.14341v1
- Authors: Anas Abdelkarim, Holger Voos, Daniel Görges
- Local PDF: not downloaded

## Linked summary

- [[summaries/0840 - Barrier Method for Inequality Constrained Factor Graph Optimization with Application to Model Predictive Control]]

## Concepts

- [[concepts/control-barrier|Control Barrier]]
- [[concepts/control-barrier-functions|Control Barrier Functions]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Factor graphs have demonstrated remarkable efficiency for robotic perception tasks, particularly in
localization and mapping applications. However, their application to optimal control problems --
especially Model Predictive Control (MPC) -- has remained limited due to fundamental challenges in
constraint handling. This paper presents a novel integration of the Barrier Interior Point Method
(BIPM) with factor graphs, implemented as an open-source extension to the widely adopted g2o
framework. Our approach introduces specialized inequality factor nodes that encode logarithmic
barrier functions, thereby overcoming the quadratic-form limitations of conventional factor graph
formulations. To the best of our knowledge, this is the first g2o-based implementation capable of
efficiently handling both equality and inequality constraints within a unified optimization backend.
We validate the method through a multi-objective adaptive cruise control application for autonomous
vehicles. Benchmark comparisons with state-of-the-art constraint-handling techniques demonstrate
faster convergence and improved computational efficiency. (Code repository:
https://github.com/snt-arg/bipm_g2o)

