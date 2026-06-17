---
doc_type: source
venue: IROS 2026
paper_index: 13
---

# 0013. EvoGymCM: Harnessing Continuous Material Stiffness for Soft Robot Co-Design

## Provenance

- arXiv: http://arxiv.org/abs/2604.08258v1
- PDF: https://arxiv.org/pdf/2604.08258v1
- Authors: Le Shen, Kangyao Huang, Wentao Zhao, Huaping Liu
- Local PDF: not downloaded

## Linked summary

- [[summaries/0013 - EvoGymCM - Harnessing Continuous Material Stiffness for Soft Robot Co-Design]]

## Concepts

- [[concepts/adapting-material|Adapting Material]]
- [[concepts/adapting-material-stiffness|Adapting Material Stiffness]]
- [[concepts/adapting-material-stiffness-field|Adapting Material Stiffness Field]]
- [[concepts/aerial-robot-that|Aerial Robot That]]

## Abstract

In the automated co-design of soft robots, precisely adapting the material stiffness field to task
environments is crucial for unlocking their full physical potential. However, mainstream platforms
(e.g., EvoGym) strictly discretize the material dimension, artificially restricting the design space
and performance of soft robots. To address this, we propose EvoGymCM (EvoGym with Continuous
Materials), a benchmark suite formally establishing continuous material stiffness as a first-class
design variable alongside morphology and control. Aligning with real-world material mechanisms,
EvoGymCM introduces two settings: (i) EvoGymCM-R (Reactive), motivated by programmable materials
with dynamically tunable stiffness; and (ii) EvoGymCM-I (Invariant), motivated by traditional
materials with invariant stiffness fields. To tackle the resulting high-dimensional coupling, we
formulate two Morphology-Material-Control co-design paradigms: (i) Reactive-Material Co-Design,
which learns real-time stiffness tuning policies to guide programmable materials; and (ii)
Invariant-Material Co-Design, which jointly optimizes morphology and fixed material fields to guide
traditional material fabrication. Systematic experiments across diverse tasks demonstrate that
continuous material optimization boosts performance and unlocks synergy across morphology, material,
and control.

