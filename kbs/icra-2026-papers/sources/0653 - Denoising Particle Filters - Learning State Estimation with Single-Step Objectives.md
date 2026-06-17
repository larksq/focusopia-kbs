---
doc_type: source
venue: ICRA 2026
paper_index: 653
---

# 0653. Denoising Particle Filters: Learning State Estimation with Single-Step Objectives

## Provenance

- arXiv: http://arxiv.org/abs/2602.19651v2
- PDF: https://arxiv.org/pdf/2602.19651v2
- Authors: Lennart Röstel, Berthold Bäuml
- Local PDF: not downloaded

## Linked summary

- [[summaries/0653 - Denoising Particle Filters - Learning State Estimation with Single-Step Objectives]]

## Concepts

- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/robotic-systems|Robotic Systems]]
- [[concepts/state-estimation|State Estimation]]

## Abstract

Learning-based methods commonly treat state estimation in robotics as a sequence modeling problem.
While this paradigm can be effective at maximizing end-to-end performance, models are often
difficult to interpret and expensive to train, since training requires unrolling sequences of
predictions in time. As an alternative to end-to-end trained state estimation, we propose a novel
particle filtering algorithm in which models are trained from individual state transitions, fully
exploiting the Markov property in robotic systems. In this framework, measurement models are learned
implicitly by minimizing a denoising score matching objective. At inference, the learned denoiser is
used alongside a (learned) dynamics model to approximately solve the Bayesian filtering equation at
each time step, effectively guiding predicted states toward the data manifold informed by
measurements. We evaluate the proposed method on challenging robotic state estimation tasks in
simulation, demonstrating competitive performance compared to tuned end-to-end trained baselines.
Importantly, our method offers the desirable composability of classical filtering algorithms,
allowing prior information and external sensor models to be incorporated without retraining.

