---
doc_type: short
full_text: sources/2664 - Flash-DMD - Towards High-Fidelity Few-Step Image Generation with Efficient Distillation and Joint Reinforcement Learning.md
---

# 2664. Flash-DMD: Towards High-Fidelity Few-Step Image Generation with Efficient Distillation and Joint Reinforcement Learning

**Source type:** CVPR 2026 accepted paper
**Paper title:** Flash-DMD: Towards High-Fidelity Few-Step Image Generation with Efficient Distillation and Joint Reinforcement Learning
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Chen_Flash-DMD_Towards_High-Fidelity_Few-Step_Image_Generation_with_Efficient_Distillation_and_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Chen_Flash-DMD_Towards_High-Fidelity_Few-Step_Image_Generation_with_Efficient_Distillation_and_CVPR_2026_paper.pdf

## Abstract-backed summary

Diffusion Models have emerged as a leading class of generative models, yet their iterative sampling
process remains computationally expensive. Timestep distillation is a promising technique to
accelerate generation, but it often requires extensive training and leads to image quality
degradation. Furthermore, fine-tuning these distilled models for specific objectives, such as
aesthetic appeal or user preference, using Reinforcement Learning (RL) is notoriously unstable and
easily falls into reward hacking. In this work, we introduce Flash-DMD, a novel framework that
enables fast convergence with distillation and joint RL-based refinement.Specifically, we first
propose an efficient timestep-aware distillation strategy that significantly reduces training cost
with enhanced realism, outperforming DMD2 with only 2.1% its training cost. Second, we introduce a
joint training scheme where the model is fine-tuned with an RL objective while the timestep
distillation training continues simultaneously. We demonstrate that the stable, well-defined loss
from the ongoing distillation acts as a powerful regularizer, effectively stabilizing the RL
training process and preventing policy collapse. Extensive experiments on score-based and flow
matching models show that our proposed Flash-DMD not only converges significantly faster but also
achieves state-of-the-art generation quality in the few-step sampling regime, outperforming existing
methods in visual quality, human preference, and text-image alignment metrics. Our work presents an
effective paradigm for training efficient, high-fidelity, and stable generative models. Codes are
attached in the supplementary.

## Key concepts

- [[concepts/diffusion-distillation|Diffusion Distillation]]
- [[concepts/diffusion-models|Diffusion Models]]
- [[concepts/efficient-diffusion-sampling|Efficient Diffusion Sampling]]
- [[concepts/flow-matching|Flow Matching]]

## Source note

- [[sources/2664 - Flash-DMD - Towards High-Fidelity Few-Step Image Generation with Efficient Distillation and Joint Reinforcement Learning]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Chen, Guanjie, Huang, Shirui, Sun, Yifu, Liu, Kai, Zhu, Jianchen, Qu, Xiaoye, Cheng, Yu, Chen, Peng

