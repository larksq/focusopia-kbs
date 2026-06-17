---
doc_type: source
venue: ICRA 2026
paper_index: 1063
---

# 1063. DRO-EDL-MPC: Evidential Deep Learning-Based Distributionally Robust Model Predictive Control for Safe Autonomous Driving

## Provenance

- arXiv: http://arxiv.org/abs/2507.05710v3
- PDF: https://arxiv.org/pdf/2507.05710v3
- Authors: Hyeongchan Ham, Heejin Ahn
- Local PDF: not downloaded

## Linked summary

- [[summaries/1063 - DRO-EDL-MPC - Evidential Deep Learning-Based Distributionally Robust Model Predictive Control for Safe Autonomous Driving]]

## Concepts

- [[concepts/autonomous-driving|Autonomous Driving]]
- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Safety is a critical concern in motion planning for autonomous vehicles. Modern autonomous vehicles
rely on neural network-based perception, but making control decisions based on these inference
results poses significant safety risks due to inherent uncertainties. To address this challenge, we
present a distributionally robust optimization (DRO) framework that accounts for both aleatoric and
epistemic perception uncertainties using evidential deep learning (EDL). Our approach introduces a
novel ambiguity set formulation based on evidential distributions that dynamically adjusts the
conservativeness according to perception confidence levels. We integrate this uncertainty-aware
constraint into model predictive control (MPC), proposing the DRO-EDL-MPC algorithm with
computational tractability for autonomous driving applications. Validation in the CARLA simulator
demonstrates that our approach maintains efficiency under high perception confidence while enforcing
conservative constraints under low confidence.

