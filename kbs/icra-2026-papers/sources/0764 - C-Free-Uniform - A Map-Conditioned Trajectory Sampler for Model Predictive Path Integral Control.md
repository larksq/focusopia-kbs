---
doc_type: source
venue: ICRA 2026
paper_index: 764
---

# 0764. C-Free-Uniform: A Map-Conditioned Trajectory Sampler for Model Predictive Path Integral Control

## Provenance

- arXiv: http://arxiv.org/abs/2510.16905v1
- PDF: https://arxiv.org/pdf/2510.16905v1
- Authors: Yukang Cao, Rahul Moorthy, O. Goktug Poyrazoglu, Volkan Isler
- Local PDF: not downloaded

## Linked summary

- [[summaries/0764 - C-Free-Uniform - A Map-Conditioned Trajectory Sampler for Model Predictive Path Integral Control]]

## Concepts

- [[concepts/aware-control|Aware Control]]
- [[concepts/collision-free|Collision Free]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]

## Abstract

Trajectory sampling is a key component of sampling-based control mechanisms. Trajectory samplers
rely on control input samplers, which generate control inputs u from a distribution p(u | x) where x
is the current state. We introduce the notion of Free Configuration Space Uniformity (C-Free-Uniform
for short) which has two key features: (i) it generates a control input distribution so as to
uniformly sample the free configuration space, and (ii) in contrast to previously introduced
trajectory sampling mechanisms where the distribution p(u | x) is independent of the environment,
C-Free-Uniform is explicitly conditioned on the current local map. Next, we integrate this sampler
into a new Model Predictive Path Integral (MPPI) Controller, CFU-MPPI. Experiments show that
CFU-MPPI outperforms existing methods in terms of success rate in challenging navigation tasks in
cluttered polygonal environments while requiring a much smaller sampling budget.

