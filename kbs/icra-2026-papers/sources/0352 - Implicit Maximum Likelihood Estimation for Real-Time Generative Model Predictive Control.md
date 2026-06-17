---
doc_type: source
venue: ICRA 2026
paper_index: 352
---

# 0352. Implicit Maximum Likelihood Estimation for Real-Time Generative Model Predictive Control

## Provenance

- arXiv: http://arxiv.org/abs/2603.13733v2
- PDF: https://arxiv.org/pdf/2603.13733v2
- Authors: Grayson Lee, Minh Bui, Shuzi Zhou, Yankai Li, Mo Chen, Ke Li
- Local PDF: not downloaded

## Linked summary

- [[summaries/0352 - Implicit Maximum Likelihood Estimation for Real-Time Generative Model Predictive Control]]

## Concepts

- [[concepts/control-mpc|Control Mpc]]
- [[concepts/predictive-control|Predictive Control]]
- [[concepts/predictive-control-mpc|Predictive Control Mpc]]
- [[concepts/time-control|Time Control]]

## Abstract

Diffusion-based models have recently shown strong performance in trajectory planning, as they are
capable of capturing diverse, multimodal distributions of complex behaviors. A key limitation of
these models is their slow inference speed, which results from the iterative denoising process. This
makes them less suitable for real-time applications such as closed-loop model predictive control
(MPC), where plans must be generated quickly and adapted continuously to a changing environment. In
this paper, we investigate Implicit Maximum Likelihood Estimation (IMLE) as an alternative
generative modeling approach for planning. IMLE offers strong mode coverage while enabling inference
that is two orders of magnitude faster, making it particularly well suited for real-time MPC tasks.
Our results demonstrate that IMLE achieves competitive performance on standard offline reinforcement
learning benchmarks compared to the standard diffusion-based planner, while substantially improving
planning speed in both open-loop and closed-loop settings. We further validate IMLE in a closed-loop
human navigation scenario, operating in real-time, demonstrating how it enables rapid and adaptive
plan generation in dynamic environments. Real-world videos and code are available at
https://gmpc-imle.github.io/.

