---
doc_type: source
venue: ICRA 2026
paper_index: 428
---

# 0428. HIPPo: Harnessing Image-To-3D Priors for Model-Free Zero-Shot 6D Pose Estimation

## Provenance

- arXiv: http://arxiv.org/abs/2502.10606v1
- PDF: https://arxiv.org/pdf/2502.10606v1
- Authors: Yibo Liu, Zhaodong Jiang, Binbin Xu, Guile Wu, Yuan Ren, Tongtong Cao, Bingbing Liu, Rui Heng Yang, Amir Rasouli, Jinjun Shan
- Local PDF: not downloaded

## Linked summary

- [[summaries/0428 - HIPPo - Harnessing Image-To-3D Priors for Model-Free Zero-Shot 6D Pose Estimation]]

## Concepts

- [[concepts/pose-estimation|Pose Estimation]]
- [[concepts/robotic-applications|Robotic Applications]]
- [[concepts/state-estimation|State Estimation]]
- [[concepts/zero-shot|Zero Shot]]

## Abstract

This work focuses on model-free zero-shot 6D object pose estimation for robotics applications. While
existing methods can estimate the precise 6D pose of objects, they heavily rely on curated CAD
models or reference images, the preparation of which is a time-consuming and labor-intensive
process. Moreover, in real-world scenarios, 3D models or reference images may not be available in
advance and instant robot reaction is desired. In this work, we propose a novel framework named
HIPPo, which eliminates the need for curated CAD models and reference images by harnessing
image-to-3D priors from Diffusion Models, enabling model-free zero-shot 6D pose estimation.
Specifically, we construct HIPPo Dreamer, a rapid image-to-mesh model built on a multiview Diffusion
Model and a 3D reconstruction foundation model. Our HIPPo Dreamer can generate a 3D mesh of any
unseen objects from a single glance in just a few seconds. Then, as more observations are acquired,
we propose to continuously refine the diffusion prior mesh model by joint optimization of object
geometry and appearance. This is achieved by a measurement-guided scheme that gradually replaces the
plausible diffusion priors with more reliable online observations. Consequently, HIPPo can instantly
estimate and track the 6D pose of a novel object and maintain a complete mesh for immediate robotic
applications. Thorough experiments on various benchmarks show that HIPPo outperforms
state-of-the-art methods in 6D object pose estimation when prior reference images are limited.

