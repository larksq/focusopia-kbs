---
doc_type: source
venue: ICRA 2026
paper_index: 408
---

# 0408. Uncertainty Comes for Free: Human-In-The-Loop Policies with Diffusion Models

## Provenance

- arXiv: http://arxiv.org/abs/2503.01876v3
- PDF: https://arxiv.org/pdf/2503.01876v3
- Authors: Zhanpeng He, Yifeng Cao, Matei Ciocarlie
- Local PDF: not downloaded

## Linked summary

- [[summaries/0408 - Uncertainty Comes for Free - Human-In-The-Loop Policies with Diffusion Models]]

## Concepts

- [[concepts/address-this|Address This]]
- [[concepts/diffusion-policy|Diffusion Policy]]
- [[concepts/fine-tuning|Fine Tuning]]
- [[concepts/robot-policies|Robot Policies]]

## Abstract

Human-in-the-loop (HitL) robot deployment has gained significant attention in both academia and
industry as a semi-autonomous paradigm that enables human operators to intervene and adjust robot
behaviors at deployment time, improving success rates. However, continuous human monitoring and
intervention can be highly labor-intensive and impractical when deploying a large number of robots.
To address this limitation, we propose a method that allows diffusion policies to actively seek
human assistance only when necessary, reducing reliance on constant human oversight. To achieve
this, we leverage the generative process of diffusion policies to compute an uncertainty-based
metric based on which the autonomous agent can decide to request operator assistance at deployment
time, without requiring any operator interaction during training. Additionally, we show that the
same method can be used for efficient data collection for fine-tuning diffusion policies in order to
improve their autonomous performance. Experimental results from simulated and real-world
environments demonstrate that our approach enhances policy performance during deployment for a
variety of scenarios.

