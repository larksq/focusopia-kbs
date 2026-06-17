---
doc_type: short
full_text: sources/3917 - Efficient Weighted Sampling via Score-based Generative Models.md
---

# 3917. Efficient Weighted Sampling via Score-based Generative Models

**Source type:** CVPR 2026 accepted paper
**Paper title:** Efficient Weighted Sampling via Score-based Generative Models
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Kim_Efficient_Weighted_Sampling_via_Score-based_Generative_Models_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Kim_Efficient_Weighted_Sampling_via_Score-based_Generative_Models_CVPR_2026_paper.pdf

## Abstract-backed summary

Weighted sampling--sampling from a probability density function (PDF) proportional to the product of
a base PDF and a weight function--is a fundamental technique with wide-ranging applications in
variance reduction, biased sampling, data augmentation, and more. Leveraging the increasing
availability of pretrained score-based generative models (SGMs), we propose a training-free weighted
sampling framework that approximates the backward diffusion process of the target distribution by
augmenting the pretrained base score function with an auxiliary guidance term, in a principled and
computationally efficient manner. Our approach builds on two key components: a lightweight
approximation of the guidance that avoids costly higher-order derivatives of both the score and
weight functions, and an uncertainty-aware scheduler that dynamically adjusts the guidance strength
based on a temporal analysis of approximation error. Together, these components enable accurate and
stable sampling without relying on particle-based resampling or Hessian evaluations commonly
required by existing methods. We validate the effectiveness of our method from synthetic to
large-scale settings such as Stable Diffusion XL, where our framework achieves 1.2xto 4.7xspeedups
while consistently matching or outperforming state-of-the-art baselines in task performance. These
results position our method as a scalable and inference-efficient solution for task-adaptive,
time-sensitive sampling in generative applications.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]

## Source note

- [[sources/3917 - Efficient Weighted Sampling via Score-based Generative Models]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Kim, Heasung, Lee, Taekyun, Kim, Hyeji, De Veciana, Gustavo

