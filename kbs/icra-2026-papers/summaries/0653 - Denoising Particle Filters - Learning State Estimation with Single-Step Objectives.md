---
doc_type: short
full_text: sources/0653 - Denoising Particle Filters - Learning State Estimation with Single-Step Objectives.md
---

# 0653. Denoising Particle Filters: Learning State Estimation with Single-Step Objectives

**Source type:** ICRA 2026 accepted arXiv paper
**Paper title:** Denoising Particle Filters: Learning State Estimation with Single-Step Objectives
**Venue:** ICRA 2026
**Source links:**
- arXiv: http://arxiv.org/abs/2602.19651v2
- PDF: https://arxiv.org/pdf/2602.19651v2

## Abstract-backed summary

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

## Key concepts

- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/robotic-systems|Robotic Systems]]
- [[concepts/state-estimation|State Estimation]]

## Source note

- [[sources/0653 - Denoising Particle Filters - Learning State Estimation with Single-Step Objectives]]

## Notes

- The paper is an accepted ICRA 2026 contribution.
- arXiv PDF URLs are preserved for provenance; PDFs were not bulk-downloaded for this KB. Official PaperCept accepted papers without an arXiv title match were skipped.
- Authors: Lennart Röstel, Berthold Bäuml

