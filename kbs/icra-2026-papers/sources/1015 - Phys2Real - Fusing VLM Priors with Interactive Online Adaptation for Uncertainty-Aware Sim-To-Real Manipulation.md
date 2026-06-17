---
doc_type: source
venue: ICRA 2026
paper_index: 1015
---

# 1015. Phys2Real: Fusing VLM Priors with Interactive Online Adaptation for Uncertainty-Aware Sim-To-Real Manipulation

## Provenance

- arXiv: http://arxiv.org/abs/2510.11689v2
- PDF: https://arxiv.org/pdf/2510.11689v2
- Authors: Maggie Wang, Stephen Tian, Aiden Swann, Ola Shorinwa, Jiajun Wu, Mac Schwager
- Local PDF: not downloaded

## Linked summary

- [[summaries/1015 - Phys2Real - Fusing VLM Priors with Interactive Online Adaptation for Uncertainty-Aware Sim-To-Real Manipulation]]

## Concepts

- [[concepts/agnostic-manipulation-policies|Agnostic Manipulation Policies]]
- [[concepts/contact-rich-manipulation-tasks|Contact Rich Manipulation Tasks]]
- [[concepts/manipulation-policies|Manipulation Policies]]
- [[concepts/robotic-manipulation|Robotic Manipulation]]

## Abstract

Learning robotic manipulation policies directly in the real world can be expensive and
time-consuming. While reinforcement learning (RL) policies trained in simulation present a scalable
alternative, effective sim-to-real transfer remains challenging, particularly for tasks that require
precise dynamics. To address this, we propose Phys2Real, a real-to-sim-to-real RL pipeline that
combines vision-language model (VLM)-inferred physical parameter estimates with interactive
adaptation through uncertainty-aware fusion. Our approach consists of three core components: (1)
high-fidelity geometric reconstruction with 3D Gaussian splatting, (2) VLM-inferred prior
distributions over physical parameters, and (3) online physical parameter estimation from
interaction data. Phys2Real conditions policies on interpretable physical parameters, refining VLM
predictions with online estimates via ensemble-based uncertainty quantification. On planar pushing
tasks of a T-block with varying center of mass (CoM) and a hammer with an off-center mass
distribution, Phys2Real achieves substantial improvements over a domain randomization baseline: 100%
vs 79% success rate for the bottom-weighted T-block, 57% vs 23% in the challenging top-weighted
T-block, and 15% faster average task completion for hammer pushing. Ablation studies indicate that
the combination of VLM and interaction information is essential for success. Project website:
https://phys2real.github.io/.

