---
doc_type: source
venue: ICRA 2026
paper_index: 416
---

# 0416. LPV-MPC for Lateral Control in Full-Scale Autonomous Racing

## Provenance

- arXiv: http://arxiv.org/abs/2603.13732v1
- PDF: https://arxiv.org/pdf/2603.13732v1
- Authors: Hassan Jardali, Ihab S. Mohamed, Durgakant Pushp, Lantao Liu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0416 - LPV-MPC for Lateral Control in Full-Scale Autonomous Racing]]

## Concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/time-control|Time Control]]

## Abstract

Autonomous racing has attracted significant attention recently, presenting challenges in selecting
an optimal controller that operates within the onboard system's computational limits and meets
operational constraints such as limited track time and high costs. This paper introduces a Linear
Parameter-Varying Model Predictive Controller (LPV-MPC) for lateral control. Implemented on an IAC
AV-24, the controller achieved stable performance at speeds exceeding 160 mph (71.5 m/s). We detail
the controller design, the methodology for extracting model parameters, and key system-level and
implementation considerations. Additionally, we report results from our final race run, providing a
comprehensive analysis of both vehicle dynamics and controller performance. A Python implementation
of the framework is available at: https://tinyurl.com/LPV-MPC-acados

